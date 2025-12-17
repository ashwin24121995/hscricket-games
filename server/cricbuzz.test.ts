import { describe, it, expect } from "vitest";

describe("Cricbuzz API Integration", () => {
  it("should fetch live matches with valid API key", async () => {
    const apiKey = process.env.RAPIDAPI_KEY;
    
    expect(apiKey).toBeDefined();
    expect(apiKey).not.toBe("");

    const response = await fetch(
      "https://cricbuzz-cricket.p.rapidapi.com/matches/v1/live",
      {
        headers: {
          "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
          "x-rapidapi-key": apiKey!,
        },
      }
    );

    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data).toBeDefined();
    expect(data.typeMatches).toBeDefined();
    
    console.log("✅ Cricbuzz API credentials validated successfully");
    console.log(`Found ${data.typeMatches?.length || 0} match types`);
  }, 10000); // 10 second timeout for API call
});
