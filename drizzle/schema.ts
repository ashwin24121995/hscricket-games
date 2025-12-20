import { mysqlTable, mysqlEnum, varchar, text, int, boolean, timestamp, decimal, index, unique, json } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Users table with custom email/password authentication
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  name: text("name"),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  totalPoints: int("totalPoints").default(0).notNull(),
  contestsJoined: int("contestsJoined").default(0).notNull(),
  contestsWon: int("contestsWon").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Cricket matches table
 */
export const matches = mysqlTable("matches", {
  id: int("id").autoincrement().primaryKey(),
  matchKey: varchar("matchKey", { length: 100 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  shortTitle: varchar("shortTitle", { length: 100 }),
  matchType: mysqlEnum("matchType", ["test", "odi", "t20", "t10", "hundred"]).notNull(),
  status: mysqlEnum("status", ["upcoming", "live", "completed", "cancelled"]).default("upcoming").notNull(),
  venue: varchar("venue", { length: 255 }),
  team1: varchar("team1", { length: 100 }).notNull(),
  team2: varchar("team2", { length: 100 }).notNull(),
  team1Logo: text("team1Logo"),
  team2Logo: text("team2Logo"),
  startTime: timestamp("startTime").notNull(),
  endTime: timestamp("endTime"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  statusIdx: index("status_idx").on(table.status),
  startTimeIdx: index("start_time_idx").on(table.startTime),
}));

export type Match = typeof matches.$inferSelect;
export type InsertMatch = typeof matches.$inferInsert;

/**
 * Cricket players table
 */
export const players = mysqlTable("players", {
  id: int("id").autoincrement().primaryKey(),
  playerKey: varchar("playerKey", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  team: varchar("team", { length: 100 }).notNull(),
  role: mysqlEnum("role", ["batsman", "bowler", "allrounder", "wicketkeeper"]).notNull(),
  credits: decimal("credits", { precision: 4, scale: 1 }).notNull(),
  image: text("image"),
  isPlaying: boolean("isPlaying").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  roleIdx: index("role_idx").on(table.role),
  teamIdx: index("team_idx").on(table.team),
}));

export type Player = typeof players.$inferSelect;
export type InsertPlayer = typeof players.$inferInsert;

/**
 * Match players - links players to specific matches with match-specific data
 */
export const matchPlayers = mysqlTable("match_players", {
  id: int("id").autoincrement().primaryKey(),
  matchId: int("matchId").notNull(),
  playerId: int("playerId").notNull(),
  isPlaying: boolean("isPlaying").default(true).notNull(),
  runs: int("runs").default(0).notNull(),
  ballsFaced: int("ballsFaced").default(0).notNull(),
  fours: int("fours").default(0).notNull(),
  sixes: int("sixes").default(0).notNull(),
  wickets: int("wickets").default(0).notNull(),
  ballsBowled: int("ballsBowled").default(0).notNull(),
  runsConceded: int("runsConceded").default(0).notNull(),
  catches: int("catches").default(0).notNull(),
  stumpings: int("stumpings").default(0).notNull(),
  runOuts: int("runOuts").default(0).notNull(),
  totalPoints: decimal("totalPoints", { precision: 6, scale: 2 }).default("0").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  matchPlayerUnique: unique("match_player_unique").on(table.matchId, table.playerId),
  matchIdx: index("match_idx").on(table.matchId),
  playerIdx: index("player_idx").on(table.playerId),
}));

export type MatchPlayer = typeof matchPlayers.$inferSelect;
export type InsertMatchPlayer = typeof matchPlayers.$inferInsert;

/**
 * Contests table
 */
export const contests = mysqlTable("contests", {
  id: int("id").autoincrement().primaryKey(),
  matchId: int("matchId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  contestType: mysqlEnum("contestType", ["public", "private", "headtohead"]).default("public").notNull(),
  entryCode: varchar("entryCode", { length: 20 }),
  maxTeams: int("maxTeams").notNull(),
  currentTeams: int("currentTeams").default(0).notNull(),
  prizePool: int("prizePool").default(0).notNull(),
  status: mysqlEnum("status", ["open", "full", "live", "completed", "cancelled"]).default("open").notNull(),
  createdBy: int("createdBy").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  matchIdx: index("match_idx").on(table.matchId),
  statusIdx: index("status_idx").on(table.status),
  createdByIdx: index("created_by_idx").on(table.createdBy),
}));

export type Contest = typeof contests.$inferSelect;
export type InsertContest = typeof contests.$inferInsert;

/**
 * User teams table
 */
export const userTeams = mysqlTable("user_teams", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  contestId: int("contestId").notNull(),
  matchId: int("matchId").notNull(),
  teamName: varchar("teamName", { length: 100 }).notNull(),
  captainId: int("captainId").notNull(),
  viceCaptainId: int("viceCaptainId").notNull(),
  totalCredits: decimal("totalCredits", { precision: 5, scale: 1 }).notNull(),
  totalPoints: decimal("totalPoints", { precision: 8, scale: 2 }).default("0").notNull(),
  rank: int("rank"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userContestUnique: unique("user_contest_unique").on(table.userId, table.contestId),
  userIdx: index("user_idx").on(table.userId),
  contestIdx: index("contest_idx").on(table.contestId),
  matchIdx: index("match_idx").on(table.matchId),
}));

export type UserTeam = typeof userTeams.$inferSelect;
export type InsertUserTeam = typeof userTeams.$inferInsert;

/**
 * Team players - links players to user teams
 */
export const teamPlayers = mysqlTable("team_players", {
  id: int("id").autoincrement().primaryKey(),
  teamId: int("teamId").notNull(),
  playerId: int("playerId").notNull(),
  isCaptain: boolean("isCaptain").default(false).notNull(),
  isViceCaptain: boolean("isViceCaptain").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  teamPlayerUnique: unique("team_player_unique").on(table.teamId, table.playerId),
  teamIdx: index("team_idx").on(table.teamId),
  playerIdx: index("player_idx").on(table.playerId),
}));

export type TeamPlayer = typeof teamPlayers.$inferSelect;
export type InsertTeamPlayer = typeof teamPlayers.$inferInsert;

/**
 * Leaderboards table - stores contest rankings
 */
export const leaderboards = mysqlTable("leaderboards", {
  id: int("id").autoincrement().primaryKey(),
  contestId: int("contestId").notNull(),
  teamId: int("teamId").notNull(),
  userId: int("userId").notNull(),
  rank: int("rank").notNull(),
  points: decimal("points", { precision: 8, scale: 2 }).notNull(),
  prize: int("prize").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  contestTeamUnique: unique("contest_team_unique").on(table.contestId, table.teamId),
  contestIdx: index("contest_idx").on(table.contestId),
  userIdx: index("user_idx").on(table.userId),
  rankIdx: index("rank_idx").on(table.rank),
}));

export type Leaderboard = typeof leaderboards.$inferSelect;
export type InsertLeaderboard = typeof leaderboards.$inferInsert;

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  teams: many(userTeams),
  contests: many(contests),
}));

export const matchesRelations = relations(matches, ({ many }) => ({
  contests: many(contests),
  matchPlayers: many(matchPlayers),
}));

export const playersRelations = relations(players, ({ many }) => ({
  matchPlayers: many(matchPlayers),
  teamPlayers: many(teamPlayers),
}));

export const contestsRelations = relations(contests, ({ one, many }) => ({
  match: one(matches, {
    fields: [contests.matchId],
    references: [matches.id],
  }),
  creator: one(users, {
    fields: [contests.createdBy],
    references: [users.id],
  }),
  teams: many(userTeams),
  leaderboards: many(leaderboards),
}));

export const userTeamsRelations = relations(userTeams, ({ one, many }) => ({
  user: one(users, {
    fields: [userTeams.userId],
    references: [users.id],
  }),
  contest: one(contests, {
    fields: [userTeams.contestId],
    references: [contests.id],
  }),
  match: one(matches, {
    fields: [userTeams.matchId],
    references: [matches.id],
  }),
  captain: one(players, {
    fields: [userTeams.captainId],
    references: [players.id],
  }),
  viceCaptain: one(players, {
    fields: [userTeams.viceCaptainId],
    references: [players.id],
  }),
  teamPlayers: many(teamPlayers),
}));

export const teamPlayersRelations = relations(teamPlayers, ({ one }) => ({
  team: one(userTeams, {
    fields: [teamPlayers.teamId],
    references: [userTeams.id],
  }),
  player: one(players, {
    fields: [teamPlayers.playerId],
    references: [players.id],
  }),
}));

export const matchPlayersRelations = relations(matchPlayers, ({ one }) => ({
  match: one(matches, {
    fields: [matchPlayers.matchId],
    references: [matches.id],
  }),
  player: one(players, {
    fields: [matchPlayers.playerId],
    references: [players.id],
  }),
}));

export const leaderboardsRelations = relations(leaderboards, ({ one }) => ({
  contest: one(contests, {
    fields: [leaderboards.contestId],
    references: [contests.id],
  }),
  team: one(userTeams, {
    fields: [leaderboards.teamId],
    references: [userTeams.id],
  }),
  user: one(users, {
    fields: [leaderboards.userId],
    references: [users.id],
  }),
}));

/**
 * Password reset tokens table
 */
export const passwordResetTokens = mysqlTable("password_reset_tokens", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  token: varchar("token", { length: 255 }).notNull().unique(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("user_id_idx").on(table.userId),
  tokenIdx: index("token_idx").on(table.token),
}));

export type PasswordResetToken = typeof passwordResetTokens.$inferSelect;
export type InsertPasswordResetToken = typeof passwordResetTokens.$inferInsert;

/**
 * Notifications table for in-app notifications
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  type: mysqlEnum("type", ["match_start", "contest_result", "team_performance", "friend_challenge", "system"]).default("system").notNull(),
  isRead: boolean("isRead").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("user_id_idx").on(table.userId),
  isReadIdx: index("is_read_idx").on(table.isRead),
}));

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

// Add relations for new tables
export const passwordResetTokensRelations = relations(passwordResetTokens, ({ one }) => ({
  user: one(users, {
    fields: [passwordResetTokens.userId],
    references: [users.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
}));

/**
 * Cricbuzz API cache table
 * Stores API responses to reduce rate limit issues
 */
export const cricbuzzCache = mysqlTable("cricbuzz_cache", {
  id: int("id").autoincrement().primaryKey(),
  cacheKey: varchar("cacheKey", { length: 100 }).notNull().unique(),
  data: json("data").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
}, (table) => ({
  cacheKeyIdx: index("cache_key_idx").on(table.cacheKey),
  expiresAtIdx: index("expires_at_idx").on(table.expiresAt),
}));

export type CricbuzzCache = typeof cricbuzzCache.$inferSelect;
export type InsertCricbuzzCache = typeof cricbuzzCache.$inferInsert;

/**
 * Cricket Data API cache table
 * Stores API responses to reduce rate limit issues
 */
export const cricketDataCache = mysqlTable("cricket_data_cache", {
  id: int("id").autoincrement().primaryKey(),
  cacheKey: varchar("cacheKey", { length: 100 }).notNull().unique(),
  data: text("data").notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
});

export type CricketDataCache = typeof cricketDataCache.$inferSelect;
