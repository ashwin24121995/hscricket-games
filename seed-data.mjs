import { drizzle } from "drizzle-orm/mysql2";
import { matches, players } from "./drizzle/schema.js";

const db = drizzle(process.env.DATABASE_URL);

async function seedData() {
  console.log("Seeding sample data...");

  // Create sample matches
  const match1 = await db.insert(matches).values({
    matchKey: "IND-vs-AUS-2024-T20-1",
    title: "India vs Australia - 1st T20I",
    shortTitle: "IND vs AUS",
    matchType: "t20",
    team1: "India",
    team2: "Australia",
    venue: "Wankhede Stadium, Mumbai",
    startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    status: "upcoming",
  });

  const match2 = await db.insert(matches).values({
    matchKey: "ENG-vs-PAK-2024-ODI-1",
    title: "England vs Pakistan - 1st ODI",
    shortTitle: "ENG vs PAK",
    matchType: "odi",
    team1: "England",
    team2: "Pakistan",
    venue: "Lord's Cricket Ground, London",
    startTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    status: "upcoming",
  });

  console.log("Matches created!");

  // Create sample players for India
  const indiaPlayers = [
    { name: "Rohit Sharma", role: "batsman", credits: 9.5 },
    { name: "Virat Kohli", role: "batsman", credits: 10.0 },
    { name: "KL Rahul", role: "wicketkeeper", credits: 9.0 },
    { name: "Hardik Pandya", role: "allrounder", credits: 9.5 },
    { name: "Ravindra Jadeja", role: "allrounder", credits: 9.0 },
    { name: "Jasprit Bumrah", role: "bowler", credits: 9.5 },
    { name: "Mohammed Shami", role: "bowler", credits: 9.0 },
    { name: "Yuzvendra Chahal", role: "bowler", credits: 8.5 },
    { name: "Shubman Gill", role: "batsman", credits: 8.5 },
    { name: "Rishabh Pant", role: "wicketkeeper", credits: 9.0 },
  ];

  // Create sample players for Australia
  const australiaPlayers = [
    { name: "David Warner", role: "batsman", credits: 9.5 },
    { name: "Steve Smith", role: "batsman", credits: 9.5 },
    { name: "Glenn Maxwell", role: "allrounder", credits: 9.0 },
    { name: "Pat Cummins", role: "bowler", credits: 9.5 },
    { name: "Mitchell Starc", role: "bowler", credits: 9.0 },
    { name: "Josh Hazlewood", role: "bowler", credits: 8.5 },
    { name: "Alex Carey", role: "wicketkeeper", credits: 8.0 },
    { name: "Marcus Stoinis", role: "allrounder", credits: 8.5 },
    { name: "Travis Head", role: "batsman", credits: 8.5 },
    { name: "Adam Zampa", role: "bowler", credits: 8.0 },
  ];

  // Create sample players for England
  const englandPlayers = [
    { name: "Jos Buttler", role: "wicketkeeper", credits: 9.5 },
    { name: "Ben Stokes", role: "allrounder", credits: 9.5 },
    { name: "Joe Root", role: "batsman", credits: 9.0 },
    { name: "Jonny Bairstow", role: "wicketkeeper", credits: 8.5 },
    { name: "Jofra Archer", role: "bowler", credits: 9.0 },
    { name: "Mark Wood", role: "bowler", credits: 8.5 },
    { name: "Adil Rashid", role: "bowler", credits: 8.5 },
    { name: "Moeen Ali", role: "allrounder", credits: 8.5 },
    { name: "Harry Brook", role: "batsman", credits: 8.0 },
    { name: "Sam Curran", role: "allrounder", credits: 8.5 },
  ];

  // Create sample players for Pakistan
  const pakistanPlayers = [
    { name: "Babar Azam", role: "batsman", credits: 10.0 },
    { name: "Mohammad Rizwan", role: "wicketkeeper", credits: 9.0 },
    { name: "Shaheen Afridi", role: "bowler", credits: 9.5 },
    { name: "Shadab Khan", role: "allrounder", credits: 8.5 },
    { name: "Haris Rauf", role: "bowler", credits: 8.5 },
    { name: "Fakhar Zaman", role: "batsman", credits: 8.5 },
    { name: "Mohammad Nawaz", role: "allrounder", credits: 8.0 },
    { name: "Naseem Shah", role: "bowler", credits: 8.0 },
    { name: "Iftikhar Ahmed", role: "allrounder", credits: 7.5 },
    { name: "Hasan Ali", role: "bowler", credits: 7.5 },
  ];

  for (const player of indiaPlayers) {
    await db.insert(players).values({
      playerKey: `IND-${player.name.replace(/\s+/g, "-").toLowerCase()}`,
      name: player.name,
      team: "India",
      role: player.role,
      credits: player.credits.toString(),
    });
  }

  for (const player of australiaPlayers) {
    await db.insert(players).values({
      playerKey: `AUS-${player.name.replace(/\s+/g, "-").toLowerCase()}`,
      name: player.name,
      team: "Australia",
      role: player.role,
      credits: player.credits.toString(),
    });
  }

  for (const player of englandPlayers) {
    await db.insert(players).values({
      playerKey: `ENG-${player.name.replace(/\s+/g, "-").toLowerCase()}`,
      name: player.name,
      team: "England",
      role: player.role,
      credits: player.credits.toString(),
    });
  }

  for (const player of pakistanPlayers) {
    await db.insert(players).values({
      playerKey: `PAK-${player.name.replace(/\s+/g, "-").toLowerCase()}`,
      name: player.name,
      team: "Pakistan",
      role: player.role,
      credits: player.credits.toString(),
    });
  }

  console.log("Sample players created!");
  console.log("✅ Seed data complete!");
  process.exit(0);
}

seedData().catch((error) => {
  console.error("Error seeding data:", error);
  process.exit(1);
});
