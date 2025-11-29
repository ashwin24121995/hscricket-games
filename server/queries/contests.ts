import { eq, and, desc } from "drizzle-orm";
import { getDb } from "../db";
import { contests, userTeams, matches } from "../../drizzle/schema";

export async function createContest(contestData: {
  matchId: number;
  title: string;
  contestType: "public" | "private" | "headtohead";
  maxTeams: number;
  prizePool?: number;
  entryCode?: string;
  createdBy: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(contests).values({
    ...contestData,
    prizePool: contestData.prizePool || 0,
  });

  return { id: Number(result[0].insertId), ...contestData };
}

export async function getContestsByMatch(matchId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .select()
    .from(contests)
    .where(eq(contests.matchId, matchId))
    .orderBy(desc(contests.createdAt));
}

export async function getContestById(contestId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select({
      contest: contests,
      match: matches,
    })
    .from(contests)
    .leftJoin(matches, eq(contests.matchId, matches.id))
    .where(eq(contests.id, contestId))
    .limit(1);

  if (result.length === 0) return null;

  return {
    ...result[0].contest,
    match: result[0].match,
  };
}

export async function joinContest(
  contestId: number,
  userId: number,
  teamId: number,
  entryCode?: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const contest = await db.select().from(contests).where(eq(contests.id, contestId)).limit(1);

  if (contest.length === 0) {
    throw new Error("Contest not found");
  }

  const contestData = contest[0];

  if (contestData.currentTeams >= contestData.maxTeams) {
    throw new Error("Contest is full");
  }

  if (contestData.contestType === "private" && contestData.entryCode !== entryCode) {
    throw new Error("Invalid entry code");
  }

  const existingTeam = await db
    .select()
    .from(userTeams)
    .where(and(eq(userTeams.userId, userId), eq(userTeams.contestId, contestId)))
    .limit(1);

  if (existingTeam.length > 0) {
    throw new Error("You have already joined this contest");
  }

  await db
    .update(contests)
    .set({ currentTeams: contestData.currentTeams + 1 })
    .where(eq(contests.id, contestId));

  if (contestData.currentTeams + 1 >= contestData.maxTeams) {
    await db.update(contests).set({ status: "full" }).where(eq(contests.id, contestId));
  }

  return { success: true };
}

export async function getUserContests(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .select({
      contest: contests,
      match: matches,
      team: userTeams,
    })
    .from(userTeams)
    .leftJoin(contests, eq(userTeams.contestId, contests.id))
    .leftJoin(matches, eq(contests.matchId, matches.id))
    .where(eq(userTeams.userId, userId))
    .orderBy(desc(matches.startTime));
}
