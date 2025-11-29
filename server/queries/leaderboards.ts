import { eq, desc } from "drizzle-orm";
import { getDb } from "../db";
import { leaderboards, userTeams, users } from "../../drizzle/schema";

export async function getLeaderboard(contestId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .select({
      leaderboard: leaderboards,
      team: userTeams,
      user: users,
    })
    .from(leaderboards)
    .leftJoin(userTeams, eq(leaderboards.teamId, userTeams.id))
    .leftJoin(users, eq(leaderboards.userId, users.id))
    .where(eq(leaderboards.contestId, contestId))
    .orderBy(leaderboards.rank);
}

export async function updateLeaderboard(contestId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const teams = await db
    .select()
    .from(userTeams)
    .where(eq(userTeams.contestId, contestId))
    .orderBy(desc(userTeams.totalPoints));

  await db.delete(leaderboards).where(eq(leaderboards.contestId, contestId));

  let rank = 1;
  for (const team of teams) {
    await db.insert(leaderboards).values({
      contestId,
      teamId: team.id,
      userId: team.userId,
      rank,
      points: team.totalPoints,
      prize: 0,
    });

    await db.update(userTeams).set({ rank }).where(eq(userTeams.id, team.id));

    rank++;
  }

  return { success: true, totalTeams: teams.length };
}
