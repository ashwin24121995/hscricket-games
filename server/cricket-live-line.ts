import { getDb } from "./db";
import { cricbuzzCache } from "../drizzle/schema";
import { eq, and, gt } from "drizzle-orm";

const CRICKET_API_URL = "https://cricket-live-line-advance.p.rapidapi.com";
const CRICKET_API_KEY = process.env.RAPIDAPI_KEY || "";
const CRICKET_API_HOST = "cricket-live-line-advance.p.rapidapi.com";

// Cache duration: 5 hours (5 refreshes per day)
const CACHE_DURATION_MS = 5 * 60 * 60 * 1000;

export interface CricketMatch {
  match_id: string;
  match_title: string;
  match_subtitle: string;
  match_status: string;
  match_date: string;
  match_time: string;
  venue: string;
  series_name: string;
  team_a_short: string;
  team_b_short: string;
  team_a_img: string;
  team_b_img: string;
  team_a_scores: string;
  team_b_scores: string;
  live_inning_number: number;
}

/**
 * Fetch data from Cricket Live Line Advance API with caching
 */
async function fetchWithCache(
  endpoint: string,
  cacheKey: string
): Promise<any> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const now = Date.now();

  try {
    // Check cache first
    const cached = await db
      .select()
      .from(cricbuzzCache)
      .where(
        and(
          eq(cricbuzzCache.cacheKey, cacheKey),
          gt(cricbuzzCache.expiresAt, new Date(now))
        )
      )
      .limit(1);

    if (cached.length > 0) {
      console.log(`[Cricket API Cache] Hit for ${cacheKey}`);
      return JSON.parse(cached[0].data as string);
    }

    // Cache miss - fetch from API
    console.log(`[Cricket API Cache] Miss for ${cacheKey}, fetching from API`);
    
    const response = await fetch(`${CRICKET_API_URL}${endpoint}`, {
      method: "GET",
      headers: {
        "x-rapidapi-host": CRICKET_API_HOST,
        "x-rapidapi-key": CRICKET_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(
        `Cricket API error: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();

    // Store in cache
    const expiresAt = new Date(now + CACHE_DURATION_MS);
    await db
      .insert(cricbuzzCache)
      .values({
        cacheKey,
        data: JSON.stringify(data),
        expiresAt,
      })
      .onDuplicateKeyUpdate({
        set: {
          data: JSON.stringify(data),
          expiresAt,
        },
      });

    console.log(`[Cricket API Cache] Stored ${cacheKey}, expires in 5 hours`);
    return data;
  } catch (error) {
    console.error(`[Cricket API Cache] Error:`, error);
    throw error;
  }
}

/**
 * Get live matches from Cricket Live Line Advance API
 */
export async function getLiveMatches(): Promise<CricketMatch[]> {
  try {
    const data = await fetchWithCache(
      "/matches?status=3&per_paged=50&paged=1&highlight_live_matches=1",
      "cricket_live_matches"
    );
    
    if (data && data.data && Array.isArray(data.data)) {
      return data.data.map((match: any) => ({
        match_id: match.match_id || "",
        match_title: match.match_title || "",
        match_subtitle: match.match_subtitle || "",
        match_status: match.match_status || "",
        match_date: match.match_date || "",
        match_time: match.match_time || "",
        venue: match.venue || "",
        series_name: match.series_name || "",
        team_a_short: match.team_a_short || "",
        team_b_short: match.team_b_short || "",
        team_a_img: match.team_a_img || "",
        team_b_img: match.team_b_img || "",
        team_a_scores: match.team_a_scores || "",
        team_b_scores: match.team_b_scores || "",
        live_inning_number: match.live_inning_number || 0,
      }));
    }
    
    return [];
  } catch (error) {
    console.error("[Cricket API] Error fetching live matches:", error);
    throw error;
  }
}

/**
 * Get upcoming matches from Cricket Live Line Advance API
 */
export async function getUpcomingMatches(): Promise<CricketMatch[]> {
  try {
    const data = await fetchWithCache(
      "/matches?status=1&per_paged=50&paged=1",
      "cricket_upcoming_matches"
    );
    
    if (data && data.data && Array.isArray(data.data)) {
      return data.data.map((match: any) => ({
        match_id: match.match_id || "",
        match_title: match.match_title || "",
        match_subtitle: match.match_subtitle || "",
        match_status: match.match_status || "",
        match_date: match.match_date || "",
        match_time: match.match_time || "",
        venue: match.venue || "",
        series_name: match.series_name || "",
        team_a_short: match.team_a_short || "",
        team_b_short: match.team_b_short || "",
        team_a_img: match.team_a_img || "",
        team_b_img: match.team_b_img || "",
        team_a_scores: match.team_a_scores || "",
        team_b_scores: match.team_b_scores || "",
        live_inning_number: match.live_inning_number || 0,
      }));
    }
    
    return [];
  } catch (error) {
    console.error("[Cricket API] Error fetching upcoming matches:", error);
    throw error;
  }
}

/**
 * Get recent/completed matches from Cricket Live Line Advance API
 */
export async function getRecentMatches(): Promise<CricketMatch[]> {
  try {
    const data = await fetchWithCache(
      "/matches?status=2&per_paged=50&paged=1",
      "cricket_recent_matches"
    );
    
    if (data && data.data && Array.isArray(data.data)) {
      return data.data.map((match: any) => ({
        match_id: match.match_id || "",
        match_title: match.match_title || "",
        match_subtitle: match.match_subtitle || "",
        match_status: match.match_status || "",
        match_date: match.match_date || "",
        match_time: match.match_time || "",
        venue: match.venue || "",
        series_name: match.series_name || "",
        team_a_short: match.team_a_short || "",
        team_b_short: match.team_b_short || "",
        team_a_img: match.team_a_img || "",
        team_b_img: match.team_b_img || "",
        team_a_scores: match.team_a_scores || "",
        team_b_scores: match.team_b_scores || "",
        live_inning_number: match.live_inning_number || 0,
      }));
    }
    
    return [];
  } catch (error) {
    console.error("[Cricket API] Error fetching recent matches:", error);
    throw error;
  }
}
