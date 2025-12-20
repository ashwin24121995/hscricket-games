import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createUser, authenticateUser, getUserById, updateUserProfile, createPasswordResetToken, resetPassword } from "./db";
import {
  getMatches,
  getMatchById,
  createMatch,
  updateMatchStatus,
  getPlayersByMatch,
  createPlayer,
  updateMatchPlayerStats,
  getMatchPlayerStats,
} from "./queries/matches";
import {
  createContest,
  getContestsByMatch,
  getContestById,
  joinContest,
  getUserContests,
} from "./queries/contests";
import {
  createUserTeam,
  getUserTeamsByContest,
  getUserTeams,
  getUserTeam,
  updateTeamPoints,
  getTeamPlayers,
} from "./queries/teams";
import { getLeaderboard, updateLeaderboard } from "./queries/leaderboards";
import { getLiveMatches, getUpcomingMatches, getCurrentMatches, getMatchInfo, getFantasySquad, getFantasyScorecard } from "./cricket-data-api";
import { SignJWT } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "your-secret-key-change-this");

export const appRouter = router({
  auth: router({
    register: publicProcedure
      .input(
        z.object({
          username: z.string().min(3).max(50),
          email: z.string().email(),
          password: z.string().min(6),
          name: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        try {
          const user = await createUser(input);

          const token = await new SignJWT({
            userId: user.id,
            username: user.username,
            email: user.email,
          })
            .setProtectedHeader({ alg: "HS256" })
            .setExpirationTime("7d")
            .sign(JWT_SECRET);

          const cookieOptions = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(COOKIE_NAME, token, {
            ...cookieOptions,
            maxAge: 7 * 24 * 60 * 60 * 1000,
          });

          return {
            success: true,
            user: {
              id: user.id,
              username: user.username,
              email: user.email,
              name: user.name,
            },
          };
        } catch (error: any) {
          throw new Error(error.message || "Registration failed");
        }
      }),

    login: publicProcedure
      .input(
        z.object({
          emailOrUsername: z.string(),
          password: z.string(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const user = await authenticateUser(input.emailOrUsername, input.password);

        if (!user) {
          throw new Error("Invalid credentials");
        }

        const token = await new SignJWT({
          userId: user.id,
          username: user.username,
          email: user.email,
        })
          .setProtectedHeader({ alg: "HS256" })
          .setExpirationTime("7d")
          .sign(JWT_SECRET);

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, token, {
          ...cookieOptions,
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return {
          success: true,
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            name: user.name,
            role: user.role,
          },
        };
      }),

    me: publicProcedure.query(async ({ ctx }) => {
      const cookies = ctx.req.headers.cookie;
      if (!cookies) return null;

      const cookieMap = cookies.split(";").reduce((acc, cookie) => {
        const [key, value] = cookie.trim().split("=");
        acc[key] = value;
        return acc;
      }, {} as Record<string, string>);

      const token = cookieMap[COOKIE_NAME];
      if (!token) return null;

      try {
        const { jwtVerify } = await import("jose");
        const { payload } = await jwtVerify(token, JWT_SECRET);

        if (payload.userId) {
          const user = await getUserById(Number(payload.userId));
          if (user) {
            return {
              id: user.id,
              username: user.username,
              email: user.email,
              name: user.name,
              role: user.role,
              avatar: user.avatar,
              totalPoints: user.totalPoints,
              contestsJoined: user.contestsJoined,
              contestsWon: user.contestsWon,
            };
          }
        }
      } catch (error) {
        console.error("JWT verification failed:", error);
      }

      return null;
    }),

    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),

    requestPasswordReset: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        try {
          const token = await createPasswordResetToken(input.email);
          
          if (!token) {
            // Don't reveal if email exists or not for security
            return {
              success: true,
              message: "If an account exists with this email, you will receive a password reset link."
            };
          }

          // In production, send email with reset link
          // For now, we'll return the token in development
          const resetLink = `${process.env.VITE_APP_URL || 'http://localhost:3000'}/reset-password?token=${token}`;
          
          console.log("Password reset link:", resetLink);
          
          // TODO: Send email with resetLink
          
          return {
            success: true,
            message: "If an account exists with this email, you will receive a password reset link.",
            token: process.env.NODE_ENV === 'development' ? token : undefined
          };
        } catch (error) {
          console.error("Password reset error:", error);
          throw new Error("Failed to process password reset request");
        }
      }),

    resetPassword: publicProcedure
      .input(
        z.object({
          token: z.string(),
          newPassword: z.string().min(6),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const success = await resetPassword(input.token, input.newPassword);
          
          if (!success) {
            throw new Error("Invalid or expired reset token");
          }

          return {
            success: true,
            message: "Password reset successfully"
          };
        } catch (error) {
          console.error("Password reset error:", error);
          throw new Error(error instanceof Error ? error.message : "Failed to reset password");
        }
      }),

    updateProfile: protectedProcedure
      .input(
        z.object({
          name: z.string().optional(),
          avatar: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        await updateUserProfile(ctx.user.id, input);
        return { success: true };
      }),
  }),

  matches: router({
    list: publicProcedure
      .input(
        z.object({
          status: z.enum(["upcoming", "live", "completed", "cancelled"]).optional(),
          limit: z.number().default(20),
        })
      )
      .query(async ({ input }) => {
        return await getMatches(input.status, input.limit);
      }),

    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await getMatchById(input.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          matchKey: z.string(),
          title: z.string(),
          shortTitle: z.string().optional(),
          matchType: z.enum(["test", "odi", "t20", "t10", "hundred"]),
          team1: z.string(),
          team2: z.string(),
          team1Logo: z.string().optional(),
          team2Logo: z.string().optional(),
          venue: z.string().optional(),
          startTime: z.string(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Only admins can create matches");
        }
        return await createMatch(input);
      }),

    updateStatus: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["upcoming", "live", "completed", "cancelled"]),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Only admins can update match status");
        }
        return await updateMatchStatus(input.id, input.status);
      }),
  }),

  players: router({
    getByMatch: publicProcedure.input(z.object({ matchId: z.number() })).query(async ({ input }) => {
      return await getPlayersByMatch(input.matchId);
    }),

    create: protectedProcedure
      .input(
        z.object({
          playerKey: z.string(),
          name: z.string(),
          team: z.string(),
          role: z.enum(["batsman", "bowler", "allrounder", "wicketkeeper"]),
          credits: z.number(),
          image: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Only admins can create players");
        }
        return await createPlayer(input);
      }),

    updateStats: protectedProcedure
      .input(
        z.object({
          matchId: z.number(),
          playerId: z.number(),
          stats: z.object({
            runs: z.number().optional(),
            ballsFaced: z.number().optional(),
            fours: z.number().optional(),
            sixes: z.number().optional(),
            wickets: z.number().optional(),
            ballsBowled: z.number().optional(),
            runsConceded: z.number().optional(),
            catches: z.number().optional(),
            stumpings: z.number().optional(),
            runOuts: z.number().optional(),
          }),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (ctx.user?.role !== "admin") {
          throw new Error("Only admins can update player stats");
        }
        return await updateMatchPlayerStats(input.matchId, input.playerId, input.stats);
      }),

    getStats: publicProcedure
      .input(
        z.object({
          matchId: z.number(),
          playerId: z.number(),
        })
      )
      .query(async ({ input }) => {
        return await getMatchPlayerStats(input.matchId, input.playerId);
      }),
  }),

  contests: router({
    create: protectedProcedure
      .input(
        z.object({
          matchId: z.number(),
          title: z.string(),
          contestType: z.enum(["public", "private", "headtohead"]),
          maxTeams: z.number(),
          prizePool: z.number().default(0),
          entryCode: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        return await createContest({ ...input, createdBy: ctx.user.id });
      }),

    getByMatch: publicProcedure.input(z.object({ matchId: z.number() })).query(async ({ input }) => {
      return await getContestsByMatch(input.matchId);
    }),

    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await getContestById(input.id);
    }),

    join: protectedProcedure
      .input(
        z.object({
          contestId: z.number(),
          teamId: z.number(),
          entryCode: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        return await joinContest(input.contestId, ctx.user.id, input.teamId, input.entryCode);
      }),

    myContests: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      return await getUserContests(ctx.user.id);
    }),
  }),

  teams: router({
    create: protectedProcedure
      .input(
        z.object({
          contestId: z.number(),
          matchId: z.number(),
          teamName: z.string(),
          captainId: z.number(),
          viceCaptainId: z.number(),
          playerIds: z.array(z.number()).length(11),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        return await createUserTeam({
          userId: ctx.user.id,
          ...input,
        });
      }),

    getByContest: protectedProcedure
      .input(z.object({ contestId: z.number() }))
      .query(async ({ input, ctx }) => {
        if (!ctx.user) throw new Error("Not authenticated");
        return await getUserTeamsByContest(ctx.user.id, input.contestId);
      }),

    getById: publicProcedure.input(z.object({ teamId: z.number() })).query(async ({ input }) => {
      return await getUserTeam(input.teamId);
    }),

    getPlayers: publicProcedure.input(z.object({ teamId: z.number() })).query(async ({ input }) => {
      return await getTeamPlayers(input.teamId);
    }),

    getUserTeams: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new Error("Not authenticated");
      return await getUserTeams(ctx.user.id);
    }),
  }),

  leaderboards: router({
    getByContest: publicProcedure.input(z.object({ contestId: z.number() })).query(async ({ input }) => {
      return await getLeaderboard(input.contestId);
    }),
  }),

  cricket: router({
    // Get all current matches (live + upcoming, excludes completed)
    getCurrentMatches: publicProcedure.query(async () => {
      return await getCurrentMatches();
    }),

    // Get only live matches (started but not ended)
    getLiveMatches: publicProcedure.query(async () => {
      return await getLiveMatches();
    }),

    // Get only upcoming matches (not started yet)
    getUpcomingMatches: publicProcedure.query(async () => {
      return await getUpcomingMatches();
    }),

    // Get detailed match information by ID
    getMatchInfo: publicProcedure
      .input(z.object({ matchId: z.string() }))
      .query(async ({ input }) => {
        return await getMatchInfo(input.matchId);
      }),

    // Get fantasy squad for a match
    getFantasySquad: publicProcedure
      .input(z.object({ matchId: z.string() }))
      .query(async ({ input }) => {
        return await getFantasySquad(input.matchId);
      }),

    // Get fantasy scorecard for a match
    getFantasyScorecard: publicProcedure
      .input(z.object({ matchId: z.string() }))
      .query(async ({ input }) => {
        return await getFantasyScorecard(input.matchId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
