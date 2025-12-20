import { ENV } from "./_core/env";
import { getDb } from "./db";
import { cricketDataCache } from "../drizzle/schema";
import { eq, and, gt } from "drizzle-orm";

const CRICKET_DATA_API_KEY = ENV.cricketDataApiKey;
const BASE_URL = "https://api.cricapi.com/v1";

// Cache duration: 2 minutes for live matches (30-second refresh on frontend)
const CACHE_DURATION_MS = 2 * 60 * 1000;

interface CricketDataResponse<T> {
  apikey: string;
  data: T;
  status: string;
  info?: {
    hitsToday: number;
    hitsUsed: number;
    hitsLimit: number;
    credits: number;
    server: number;
    offsetRows: number;
    totalRows: number;
    queryTime: number;
    s: number;
    cache: number;
  };
}

export interface TeamInfo {
  name: string;
  shortname: string;
  img: string;
}

export interface ScoreInfo {
  r: number;  // runs
  w: number;  // wickets
  o: number;  // overs
  inning: string;
}

export interface CricketMatch {
  id: string;
  name: string;
  matchType: string;  // "test", "t20", "odi", etc.
  status: string;
  venue: string;
  date: string;  // YYYY-MM-DD
  dateTimeGMT: string;  // ISO 8601
  teams: string[];
  teamInfo: TeamInfo[];
  score?: ScoreInfo[];
  series_id: string;
  fantasyEnabled: boolean;
  bbbEnabled: boolean;
  hasSquad: boolean;
  matchStarted: boolean;
  matchEnded: boolean;
}

/**
 * Fetch data from Cricket Data API with caching
 */
async function fetchWithCache<T>(
  endpoint: string,
  cacheKey: string,
  params: Record<string, string> = {}
): Promise<T> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Check cache first
  const cached = await db
    .select()
    .from(cricketDataCache)
    .where(
      and(
        eq(cricketDataCache.cacheKey, cacheKey),
        gt(cricketDataCache.expiresAt, new Date())
      )
    )
    .limit(1);

  if (cached.length > 0) {
    console.log(`[Cricket Data API Cache] Hit for ${cacheKey}`);
    return JSON.parse(cached[0].data) as T;
  }

  // Cache miss - fetch from API
  console.log(`[Cricket Data API] Fetching ${endpoint}`);
  
  const url = new URL(`${BASE_URL}/${endpoint}`);
  url.searchParams.append("apikey", CRICKET_DATA_API_KEY);
  
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.append(key, value);
  }

  const response = await fetch(url.toString());
  
  if (!response.ok) {
    throw new Error(`Cricket Data API error: ${response.status} ${response.statusText}`);
  }

  const json = (await response.json()) as CricketDataResponse<T>;
  
  if (json.status !== "success") {
    throw new Error(`Cricket Data API returned status: ${json.status}`);
  }

  // Store in cache
  const expiresAt = new Date(Date.now() + CACHE_DURATION_MS);
  
  await db
    .insert(cricketDataCache)
    .values({
      cacheKey,
      data: JSON.stringify(json.data),
      expiresAt,
    })
    .onDuplicateKeyUpdate({
      set: {
        data: JSON.stringify(json.data),
        expiresAt,
      },
    });

  console.log(`[Cricket Data API Cache] Stored ${cacheKey} until ${expiresAt.toISOString()}`);
  
  return json.data;
}

/**
 * Get all current matches (live + upcoming)
 * Returns matches that are either:
 * - Not started yet (upcoming)
 * - Started but not ended (live)
 * Filters out completed matches
 */
export async function getCurrentMatches(): Promise<CricketMatch[]> {
  try {
    const matches = await fetchWithCache<CricketMatch[]>(
      "currentMatches",
      "current_matches",
      { offset: "0" }
    );

    // Filter out completed matches
    const activeMatches = matches.filter(match => !match.matchEnded);
    
    console.log(`[Cricket Data API] Found ${activeMatches.length} active matches (${matches.length} total, ${matches.length - activeMatches.length} completed)`);
    
    return activeMatches;
  } catch (error) {
    console.error("[Cricket Data API] Error fetching current matches:", error);
    throw error;
  }
}

/**
 * Get only live matches (started but not ended)
 */
export async function getLiveMatches(): Promise<CricketMatch[]> {
  const matches = await getCurrentMatches();
  return matches.filter(match => match.matchStarted && !match.matchEnded);
}

/**
 * Get all matches from /matches endpoint (includes past, present, future)
 */
export async function getAllMatches(): Promise<CricketMatch[]> {
  try {
    const matches = await fetchWithCache<CricketMatch[]>(
      "matches",
      "all_matches",
      { offset: "0" }
    );
    
    console.log(`[Cricket Data API] Found ${matches.length} total matches from /matches endpoint`);
    
    return matches;
  } catch (error) {
    console.error("[Cricket Data API] Error fetching all matches:", error);
    throw error;
  }
}

/**
 * Get only upcoming matches (date is in the future)
 * Note: API sometimes marks future matches as started/ended, so we filter by date only
 */
export async function getUpcomingMatches(): Promise<CricketMatch[]> {
  try {
    const allMatches = await getAllMatches();
    const now = new Date();
    
    const upcomingMatches = allMatches.filter(match => {
      // Parse match date/time
      const matchDateTime = new Date(match.dateTimeGMT);
      
      // Match must be in the future (at least 1 hour from now)
      return matchDateTime.getTime() > now.getTime() + (60 * 60 * 1000);
    });
    
    // Sort by date ascending (earliest first)
    upcomingMatches.sort((a, b) => {
      return new Date(a.dateTimeGMT).getTime() - new Date(b.dateTimeGMT).getTime();
    });
    
    console.log(`[Cricket Data API] Found ${upcomingMatches.length} upcoming matches (filtered by future date only)`);
    
    return upcomingMatches;
  } catch (error) {
    console.error("[Cricket Data API] Error fetching upcoming matches:", error);
    throw error;
  }
}

/**
 * Get detailed match information
 */
export async function getMatchInfo(matchId: string): Promise<any> {
  try {
    const matchInfo = await fetchWithCache<any>(
      "match_info",
      `match_info_${matchId}`,
      { id: matchId }
    );
    
    return matchInfo;
  } catch (error) {
    console.error(`[Cricket Data API] Error fetching match info for ${matchId}:`, error);
    throw error;
  }
}

/**
 * Get fantasy squad for a match
 */
export async function getFantasySquad(matchId: string): Promise<any> {
  try {
    const squad = await fetchWithCache<any>(
      "fantasy_squad",
      `fantasy_squad_${matchId}`,
      { id: matchId }
    );
    
    return squad;
  } catch (error) {
    console.error(`[Cricket Data API] Error fetching fantasy squad for ${matchId}:`, error);
    throw error;
  }
}

/**
 * Get fantasy scorecard for a match
 */
export async function getFantasyScorecard(matchId: string): Promise<any> {
  try {
    const scorecard = await fetchWithCache<any>(
      "fantasy_scorecard",
      `fantasy_scorecard_${matchId}`,
      { id: matchId }
    );
    
    return scorecard;
  } catch (error) {
    console.error(`[Cricket Data API] Error fetching fantasy scorecard for ${matchId}:`, error);
    throw error;
  }
}

/**
 * Get fantasy match points
 */
export async function getFantasyMatchPoints(matchId: string): Promise<any> {
  try {
    const points = await fetchWithCache<any>(
      "fantasy_match_points",
      `fantasy_match_points_${matchId}`,
      { id: matchId }
    );
    
    return points;
  } catch (error) {
    console.error(`[Cricket Data API] Error fetching fantasy match points for ${matchId}:`, error);
    throw error;
  }
}
