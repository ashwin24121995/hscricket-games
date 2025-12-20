import { describe, it, expect } from "vitest";
import { getCurrentMatches } from "./cricket-data-api";

describe("Cricket Data API Key Validation", () => {
  it("should successfully fetch current matches with valid API key", async () => {
    // This test validates that the CRICKET_DATA_API_KEY is correctly configured
    // by making a real API call to the currentMatches endpoint
    const matches = await getCurrentMatches();
    
    // Should return an array (may be empty if no current matches)
    expect(Array.isArray(matches)).toBe(true);
    
    // If there are matches, verify the structure
    if (matches.length > 0) {
      const match = matches[0];
      expect(match).toHaveProperty("id");
      expect(match).toHaveProperty("name");
      expect(match).toHaveProperty("matchType");
      expect(match).toHaveProperty("status");
    }
    
    console.log(`✅ API Key validated successfully. Found ${matches.length} current matches.`);
  }, 15000); // 15 second timeout for API call
});
