import { eq, and } from "drizzle-orm";
import { getDb } from "../db";
import { userTeams, teamPlayers, players, matchPlayers } from "../../drizzle/schema";

export async function createUserTeam(teamData: {
  userId: number;
  contestId: number;
  matchId: number;
  teamName: string;
  captainId: number;
  viceCaptainId: number;
  playerIds: number[];
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (teamData.playerIds.length !== 11) {
    throw new Error("Team must have exactly 11 players");
  }

  if (teamData.captainId === teamData.viceCaptainId) {
    throw new Error("Captain and vice-captain must be different players");
  }

  if (!teamData.playerIds.includes(teamData.captainId)) {
    throw new Error("Captain must be in the team");
  }

  if (!teamData.playerIds.includes(teamData.viceCaptainId)) {
    throw new Error("Vice-captain must be in the team");
  }

  const allPlayersData = await Promise.all(
    teamData.playerIds.map(async (playerId) => {
      const result = await db.select().from(players).where(eq(players.id, playerId)).limit(1);
      return result[0];
    })
  );

  let totalCredits = 0;
  const roleCounts = {
    batsman: 0,
    bowler: 0,
    allrounder: 0,
    wicketkeeper: 0,
  };

  for (const player of allPlayersData) {
    if (!player) throw new Error("Invalid player selected");
    totalCredits += Number(player.credits);
    roleCounts[player.role]++;
  }

  if (totalCredits > 100) {
    throw new Error(`Team exceeds credit limit. Total: ${totalCredits}, Max: 100`);
  }

  if (roleCounts.wicketkeeper < 1 || roleCounts.wicketkeeper > 4) {
    throw new Error("Team must have 1-4 wicketkeepers");
  }
  if (roleCounts.batsman < 3 || roleCounts.batsman > 6) {
    throw new Error("Team must have 3-6 batsmen");
  }
  if (roleCounts.bowler < 3 || roleCounts.bowler > 6) {
    throw new Error("Team must have 3-6 bowlers");
  }
  if (roleCounts.allrounder < 1 || roleCounts.allrounder > 4) {
    throw new Error("Team must have 1-4 all-rounders");
  }

  const teamResult = await db.insert(userTeams).values({
    userId: teamData.userId,
    contestId: teamData.contestId,
    matchId: teamData.matchId,
    teamName: teamData.teamName,
    captainId: teamData.captainId,
    viceCaptainId: teamData.viceCaptainId,
    totalCredits: totalCredits.toString(),
  });

  const teamId = Number(teamResult[0].insertId);

  for (const playerId of teamData.playerIds) {
    await db.insert(teamPlayers).values({
      teamId,
      playerId,
      isCaptain: playerId === teamData.captainId,
      isViceCaptain: playerId === teamData.viceCaptainId,
    });
  }

  return { id: teamId, ...teamData, totalCredits };
}

export async function getUserTeamsByContest(userId: number, contestId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .select()
    .from(userTeams)
    .where(and(eq(userTeams.userId, userId), eq(userTeams.contestId, contestId)));
}

export async function getUserTeams(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .select()
    .from(userTeams)
    .where(eq(userTeams.userId, userId))
    .orderBy(userTeams.createdAt);
}

export async function getUserTeam(teamId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(userTeams).where(eq(userTeams.id, teamId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getTeamPlayers(teamId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .select({
      teamPlayer: teamPlayers,
      player: players,
    })
    .from(teamPlayers)
    .leftJoin(players, eq(teamPlayers.playerId, players.id))
    .where(eq(teamPlayers.teamId, teamId));
}

export async function updateTeamPoints(teamId: number, matchId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const team = await getUserTeam(teamId);
  if (!team) throw new Error("Team not found");

  const teamPlayersList = await getTeamPlayers(teamId);

  let totalPoints = 0;

  for (const tp of teamPlayersList) {
    if (!tp.player) continue;

    const stats = await db
      .select()
      .from(matchPlayers)
      .where(and(eq(matchPlayers.matchId, matchId), eq(matchPlayers.playerId, tp.player.id)))
      .limit(1);

    if (stats.length > 0) {
      let playerPoints = Number(stats[0].totalPoints);

      if (tp.teamPlayer.isCaptain) {
        playerPoints *= 2;
      } else if (tp.teamPlayer.isViceCaptain) {
        playerPoints *= 1.5;
      }

      totalPoints += playerPoints;
    }
  }

  await db
    .update(userTeams)
    .set({ totalPoints: totalPoints.toString() })
    .where(eq(userTeams.id, teamId));

  return { teamId, totalPoints };
}
