import { eq, and, desc } from "drizzle-orm";
import { getDb } from "../db";
import { matches, players, matchPlayers } from "../../drizzle/schema";

export async function getMatches(status?: string, limit: number = 20) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (status) {
    return await db
      .select()
      .from(matches)
      .where(eq(matches.status, status as any))
      .orderBy(desc(matches.startTime))
      .limit(limit);
  }

  return await db.select().from(matches).orderBy(desc(matches.startTime)).limit(limit);
}

export async function getMatchById(matchId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(matches).where(eq(matches.id, matchId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createMatch(matchData: {
  matchKey: string;
  title: string;
  shortTitle?: string;
  matchType: "test" | "odi" | "t20" | "t10" | "hundred";
  team1: string;
  team2: string;
  team1Logo?: string;
  team2Logo?: string;
  venue?: string;
  startTime: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(matches).values({
    ...matchData,
    startTime: new Date(matchData.startTime),
  });

  return { id: Number(result[0].insertId), ...matchData };
}

export async function updateMatchStatus(
  matchId: number,
  status: "upcoming" | "live" | "completed" | "cancelled"
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(matches).set({ status }).where(eq(matches.id, matchId));
  return { success: true };
}

export async function getPlayersByMatch(matchId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const match = await getMatchById(matchId);
  if (!match) throw new Error("Match not found");

  const team1Players = await db.select().from(players).where(eq(players.team, match.team1));
  const team2Players = await db.select().from(players).where(eq(players.team, match.team2));

  return {
    team1: team1Players,
    team2: team2Players,
    all: [...team1Players, ...team2Players],
  };
}

export async function createPlayer(playerData: {
  playerKey: string;
  name: string;
  team: string;
  role: "batsman" | "bowler" | "allrounder" | "wicketkeeper";
  credits: number;
  image?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(players).values({
    ...playerData,
    credits: playerData.credits.toString(),
  });

  return { id: Number(result[0].insertId), ...playerData };
}

export async function updateMatchPlayerStats(
  matchId: number,
  playerId: number,
  stats: {
    runs?: number;
    ballsFaced?: number;
    fours?: number;
    sixes?: number;
    wickets?: number;
    ballsBowled?: number;
    runsConceded?: number;
    catches?: number;
    stumpings?: number;
    runOuts?: number;
  }
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await db
    .select()
    .from(matchPlayers)
    .where(and(eq(matchPlayers.matchId, matchId), eq(matchPlayers.playerId, playerId)))
    .limit(1);

  const points = calculatePlayerPoints(stats);

  if (existing.length === 0) {
    await db.insert(matchPlayers).values({
      matchId,
      playerId,
      ...stats,
      totalPoints: points.toString(),
    });
  } else {
    await db
      .update(matchPlayers)
      .set({ ...stats, totalPoints: points.toString() })
      .where(and(eq(matchPlayers.matchId, matchId), eq(matchPlayers.playerId, playerId)));
  }

  return { success: true, points };
}

export async function getMatchPlayerStats(matchId: number, playerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(matchPlayers)
    .where(and(eq(matchPlayers.matchId, matchId), eq(matchPlayers.playerId, playerId)))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

function calculatePlayerPoints(stats: {
  runs?: number;
  ballsFaced?: number;
  fours?: number;
  sixes?: number;
  wickets?: number;
  ballsBowled?: number;
  runsConceded?: number;
  catches?: number;
  stumpings?: number;
  runOuts?: number;
}): number {
  let points = 0;

  if (stats.runs) {
    points += stats.runs * 1;
    if (stats.runs >= 100) points += 16;
    else if (stats.runs >= 50) points += 8;
    else if (stats.runs >= 30) points += 4;
  }

  if (stats.fours) points += stats.fours * 1;
  if (stats.sixes) points += stats.sixes * 2;

  if (stats.runs && stats.ballsFaced && stats.ballsFaced >= 10) {
    const strikeRate = (stats.runs / stats.ballsFaced) * 100;
    if (strikeRate >= 170) points += 6;
    else if (strikeRate >= 150) points += 4;
    else if (strikeRate >= 130) points += 2;
    else if (strikeRate < 60) points -= 2;
    else if (strikeRate < 50) points -= 4;
  }

  if (stats.wickets) {
    points += stats.wickets * 25;
    if (stats.wickets >= 5) points += 16;
    else if (stats.wickets >= 4) points += 8;
    else if (stats.wickets >= 3) points += 4;
  }

  if (stats.ballsBowled && stats.runsConceded !== undefined && stats.ballsBowled >= 12) {
    const overs = stats.ballsBowled / 6;
    const economyRate = stats.runsConceded / overs;
    if (economyRate < 5) points += 6;
    else if (economyRate < 6) points += 4;
    else if (economyRate < 7) points += 2;
    else if (economyRate > 10) points -= 2;
    else if (economyRate > 11) points -= 4;
  }

  if (stats.catches) points += stats.catches * 8;
  if (stats.stumpings) points += stats.stumpings * 12;
  if (stats.runOuts) points += stats.runOuts * 6;

  return Math.max(0, points);
}
