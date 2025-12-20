import { describe, it, expect } from "vitest";
import { getCurrentMatches, getLiveMatches, getUpcomingMatches } from "./cricket-data-api";

describe("Cricket Data API Integration", () => {
  it("should fetch current matches successfully", async () => {
    const matches = await getCurrentMatches();
    
    expect(matches).toBeDefined();
    expect(Array.isArray(matches)).toBe(true);
    
    console.log(`✅ Cricket Data API: Found ${matches.length} current matches`);
    
    if (matches.length > 0) {
      const firstMatch = matches[0];
      expect(firstMatch).toHaveProperty("id");
      expect(firstMatch).toHaveProperty("name");
      expect(firstMatch).toHaveProperty("matchStarted");
      expect(firstMatch).toHaveProperty("matchEnded");
      expect(firstMatch).toHaveProperty("teams");
      expect(firstMatch).toHaveProperty("teamInfo");
      
      console.log(`✅ Sample match: ${firstMatch.name}`);
      console.log(`   - Match ID: ${firstMatch.id}`);
      console.log(`   - Status: ${firstMatch.status}`);
      console.log(`   - Started: ${firstMatch.matchStarted}, Ended: ${firstMatch.matchEnded}`);
      console.log(`   - Teams: ${firstMatch.teams.join(" vs ")}`);
    }
  }, 30000); // 30 second timeout for API call

  it("should filter live matches correctly", async () => {
    const liveMatches = await getLiveMatches();
    
    expect(Array.isArray(liveMatches)).toBe(true);
    
    // All live matches should have matchStarted=true and matchEnded=false
    liveMatches.forEach(match => {
      expect(match.matchStarted).toBe(true);
      expect(match.matchEnded).toBe(false);
    });
    
    console.log(`✅ Found ${liveMatches.length} live matches`);
  }, 30000);

  it("should filter upcoming matches correctly", async () => {
    const upcomingMatches = await getUpcomingMatches();
    
    expect(Array.isArray(upcomingMatches)).toBe(true);
    
    // All upcoming matches should have matchStarted=false
    upcomingMatches.forEach(match => {
      expect(match.matchStarted).toBe(false);
      expect(match.matchEnded).toBe(false);
    });
    
    console.log(`✅ Found ${upcomingMatches.length} upcoming matches`);
  }, 30000);

  it("should not return completed matches", async () => {
    const matches = await getCurrentMatches();
    
    // No match should have matchEnded=true
    const completedMatches = matches.filter(match => match.matchEnded);
    expect(completedMatches.length).toBe(0);
    
    console.log(`✅ Correctly filtered out completed matches`);
  }, 30000);
});
