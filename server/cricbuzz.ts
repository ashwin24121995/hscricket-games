/**
 * Cricbuzz API Integration
 * Fetches live cricket match data from Cricbuzz via RapidAPI
 */

import { getDb } from "./db";
import { cricbuzzCache } from "../drizzle/schema";
import { eq, gt } from "drizzle-orm";

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;
const API_BASE_URL = "https://cricbuzz-cricket.p.rapidapi.com";

// Cache duration: 5 hours (5 refreshes per day)
const CACHE_DURATION_MS = 5 * 60 * 60 * 1000; // 5 hours in milliseconds

interface CricbuzzTeam {
  teamId: number;
  teamName: string;
  teamSName?: string;
  imageId?: number;
}

interface CricbuzzVenueInfo {
  id?: number;
  ground: string;
  city: string;
  country?: string;
}

interface CricbuzzMatchInfo {
  matchId: number;
  seriesId: number;
  seriesName: string;
  matchDesc: string;
  matchFormat: string;
  startDate: string; // Unix timestamp in milliseconds
  endDate: string;
  state: string; // "Complete", "Live", "Upcoming", etc.
  status: string;
  team1: CricbuzzTeam;
  team2: CricbuzzTeam;
  venueInfo: CricbuzzVenueInfo;
  currBatTeamId?: number;
  seriesStartDt?: string;
  seriesEndDt?: string;
  isTimeAnnounced?: boolean;
  stateTitle?: string;
}

interface CricbuzzInnings {
  inningsId: number;
  runs: number;
  wickets: number;
  overs: number;
}

interface CricbuzzTeamScore {
  inngs1?: CricbuzzInnings;
  inngs2?: CricbuzzInnings;
}

interface CricbuzzMatchScore {
  team1Score?: CricbuzzTeamScore;
  team2Score?: CricbuzzTeamScore;
}

interface CricbuzzMatch {
  matchInfo: CricbuzzMatchInfo;
  matchScore?: CricbuzzMatchScore;
}

interface CricbuzzSeriesMatch {
  seriesAdWrapper: {
    seriesId: number;
    seriesName: string;
    matches: CricbuzzMatch[];
  };
}

interface CricbuzzTypeMatch {
  matchType: string;
  seriesMatches: CricbuzzSeriesMatch[];
}

interface CricbuzzResponse {
  typeMatches: CricbuzzTypeMatch[];
}

/**
 * Get data from cache or fetch from API
 */
async function getCachedOrFetch(cacheKey: string, endpoint: string): Promise<CricbuzzResponse> {
  const db = await getDb();
  
  if (!db) {
    // Fallback to direct API call if DB is unavailable
    return fetchCricbuzzMatchesDirect(endpoint);
  }

  try {
    // Check cache first
    const cached = await db
      .select()
      .from(cricbuzzCache)
      .where(eq(cricbuzzCache.cacheKey, cacheKey))
      .limit(1);

    const now = new Date();

    // Return cached data if it exists and hasn't expired
    if (cached.length > 0 && new Date(cached[0].expiresAt) > now) {
      console.log(`[Cricbuzz Cache] Using cached data for ${cacheKey}`);
      return cached[0].data as CricbuzzResponse;
    }

    // Cache miss or expired - fetch from API
    console.log(`[Cricbuzz Cache] Cache miss/expired for ${cacheKey}, fetching from API`);
    const data = await fetchCricbuzzMatchesDirect(endpoint);

    // Store in cache
    const expiresAt = new Date(now.getTime() + CACHE_DURATION_MS);
    
    if (cached.length > 0) {
      // Update existing cache
      await db
        .update(cricbuzzCache)
        .set({ data: data as any, createdAt: now, expiresAt })
        .where(eq(cricbuzzCache.cacheKey, cacheKey));
    } else {
      // Insert new cache
      await db.insert(cricbuzzCache).values({
        cacheKey,
        data: data as any,
        expiresAt,
      });
    }

    return data;
  } catch (error) {
    console.error(`[Cricbuzz Cache] Error:`, error);
    // Fallback to direct API call on cache error
    return fetchCricbuzzMatchesDirect(endpoint);
  }
}

/**
 * Fetch matches directly from Cricbuzz API (no caching)
 */
async function fetchCricbuzzMatchesDirect(endpoint: string): Promise<CricbuzzResponse> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
      "x-rapidapi-key": RAPIDAPI_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(`Cricbuzz API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get live/current matches
 */
export async function getLiveMatches(): Promise<CricbuzzMatch[]> {
  const data = await getCachedOrFetch("live_matches", "/matches/v1/live");
  return extractMatches(data);
}

/**
 * Get upcoming matches
 */
export async function getUpcomingMatches(): Promise<CricbuzzMatch[]> {
  const data = await getCachedOrFetch("upcoming_matches", "/matches/v1/upcoming");
  return extractMatches(data);
}

/**
 * Get recent matches
 */
export async function getRecentMatches(): Promise<CricbuzzMatch[]> {
  const data = await getCachedOrFetch("recent_matches", "/matches/v1/recent");
  return extractMatches(data);
}

/**
 * Extract matches from Cricbuzz response structure
 */
function extractMatches(data: CricbuzzResponse): CricbuzzMatch[] {
  const matches: CricbuzzMatch[] = [];

  if (!data.typeMatches) {
    return matches;
  }

  for (const typeMatch of data.typeMatches) {
    if (!typeMatch.seriesMatches) continue;

    for (const seriesMatch of typeMatch.seriesMatches) {
      if (!seriesMatch.seriesAdWrapper?.matches) continue;

      matches.push(...seriesMatch.seriesAdWrapper.matches);
    }
  }

  return matches;
}

/**
 * Filter matches by date
 */
export function filterMatchesByDate(
  matches: CricbuzzMatch[],
  targetDate: Date
): CricbuzzMatch[] {
  const targetDateStr = targetDate.toISOString().split("T")[0]; // YYYY-MM-DD

  return matches.filter((match) => {
    const matchDate = new Date(parseInt(match.matchInfo.startDate));
    const matchDateStr = matchDate.toISOString().split("T")[0];
    return matchDateStr === targetDateStr;
  });
}

/**
 * Get matches for today and past 1 day (current matches)
 */
export async function getTodayMatches(): Promise<CricbuzzMatch[]> {
  const liveMatches = await getLiveMatches();
  const recentMatches = await getRecentMatches();
  
  // Combine live and recent matches
  const allMatches = [...liveMatches, ...recentMatches];
  
  // Get current time and 1 day ago
  const now = new Date();
  const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  
  // Filter matches from past 1 day to now
  return allMatches.filter((match) => {
    const matchDate = new Date(parseInt(match.matchInfo.startDate));
    return matchDate >= oneDayAgo && matchDate <= now;
  });
}

/**
 * Get matches for next 3 days (upcoming matches)
 */
export async function getFutureMatches(): Promise<CricbuzzMatch[]> {
  const upcomingMatches = await getUpcomingMatches();
  const now = new Date();
  const threeDaysLater = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);

  return upcomingMatches.filter((match) => {
    const matchDate = new Date(parseInt(match.matchInfo.startDate));
    return matchDate >= now && matchDate <= threeDaysLater;
  });
}

export type { CricbuzzMatch, CricbuzzMatchInfo, CricbuzzMatchScore };
