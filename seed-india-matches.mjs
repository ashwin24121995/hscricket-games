import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './drizzle/schema.js';

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection, { schema, mode: 'default' });

// 20 India matches with realistic details
const indiaMatches = [
  // T20 Matches
  {
    matchKey: 'IND-AUS-T20-2024-12-05',
    title: 'India vs Australia, 1st T20I',
    shortTitle: 'IND vs AUS',
    team1: 'India',
    team2: 'Australia',
    matchType: 't20',
    venue: 'Wankhede Stadium, Mumbai',
    startTime: new Date('2024-12-05T19:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-AUS-T20-2024-12-07',
    title: 'India vs Australia, 2nd T20I',
    shortTitle: 'IND vs AUS',
    team1: 'India',
    team2: 'Australia',
    matchType: 't20',
    venue: 'M. Chinnaswamy Stadium, Bangalore',
    startTime: new Date('2024-12-07T19:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-AUS-T20-2024-12-09',
    title: 'India vs Australia, 3rd T20I',
    shortTitle: 'IND vs AUS',
    team1: 'India',
    team2: 'Australia',
    matchType: 't20',
    venue: 'Rajiv Gandhi International Stadium, Hyderabad',
    startTime: new Date('2024-12-09T19:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-SA-T20-2024-12-12',
    title: 'India vs South Africa, 1st T20I',
    shortTitle: 'IND vs SA',
    team1: 'India',
    team2: 'South Africa',
    matchType: 't20',
    venue: 'Eden Gardens, Kolkata',
    startTime: new Date('2024-12-12T19:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-SA-T20-2024-12-14',
    title: 'India vs South Africa, 2nd T20I',
    shortTitle: 'IND vs SA',
    team1: 'India',
    team2: 'South Africa',
    matchType: 't20',
    venue: 'Arun Jaitley Stadium, Delhi',
    startTime: new Date('2024-12-14T19:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-ENG-T20-2024-12-18',
    title: 'India vs England, 1st T20I',
    shortTitle: 'IND vs ENG',
    team1: 'India',
    team2: 'England',
    matchType: 't20',
    venue: 'MA Chidambaram Stadium, Chennai',
    startTime: new Date('2024-12-18T19:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-ENG-T20-2024-12-20',
    title: 'India vs England, 2nd T20I',
    shortTitle: 'IND vs ENG',
    team1: 'India',
    team2: 'England',
    matchType: 't20',
    venue: 'Sawai Mansingh Stadium, Jaipur',
    startTime: new Date('2024-12-20T19:30:00'),
    status: 'upcoming',
  },
  
  // ODI Matches
  {
    matchKey: 'IND-PAK-ODI-2024-12-23',
    title: 'India vs Pakistan, 1st ODI',
    shortTitle: 'IND vs PAK',
    team1: 'India',
    team2: 'Pakistan',
    matchType: 'odi',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    startTime: new Date('2024-12-23T14:00:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-PAK-ODI-2024-12-26',
    title: 'India vs Pakistan, 2nd ODI',
    shortTitle: 'IND vs PAK',
    team1: 'India',
    team2: 'Pakistan',
    matchType: 'odi',
    venue: 'Punjab Cricket Association Stadium, Mohali',
    startTime: new Date('2024-12-26T14:00:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-PAK-ODI-2024-12-29',
    title: 'India vs Pakistan, 3rd ODI',
    shortTitle: 'IND vs PAK',
    team1: 'India',
    team2: 'Pakistan',
    matchType: 'odi',
    venue: 'Wankhede Stadium, Mumbai',
    startTime: new Date('2024-12-29T14:00:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-NZ-ODI-2025-01-02',
    title: 'India vs New Zealand, 1st ODI',
    shortTitle: 'IND vs NZ',
    team1: 'India',
    team2: 'New Zealand',
    matchType: 'odi',
    venue: 'Holkar Cricket Stadium, Indore',
    startTime: new Date('2025-01-02T14:00:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-NZ-ODI-2025-01-05',
    title: 'India vs New Zealand, 2nd ODI',
    shortTitle: 'IND vs NZ',
    team1: 'India',
    team2: 'New Zealand',
    matchType: 'odi',
    venue: 'Barabati Stadium, Cuttack',
    startTime: new Date('2025-01-05T14:00:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-NZ-ODI-2025-01-08',
    title: 'India vs New Zealand, 3rd ODI',
    shortTitle: 'IND vs NZ',
    team1: 'India',
    team2: 'New Zealand',
    matchType: 'odi',
    venue: 'Green Park Stadium, Kanpur',
    startTime: new Date('2025-01-08T14:00:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-WI-ODI-2025-01-12',
    title: 'India vs West Indies, 1st ODI',
    shortTitle: 'IND vs WI',
    team1: 'India',
    team2: 'West Indies',
    matchType: 'odi',
    venue: 'Vidarbha Cricket Association Stadium, Nagpur',
    startTime: new Date('2025-01-12T14:00:00'),
    status: 'upcoming',
  },
  
  // Test Matches
  {
    matchKey: 'IND-ENG-TEST-2025-01-15',
    title: 'India vs England, 1st Test',
    shortTitle: 'IND vs ENG',
    team1: 'India',
    team2: 'England',
    matchType: 'test',
    venue: 'M. Chinnaswamy Stadium, Bangalore',
    startTime: new Date('2025-01-15T09:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-ENG-TEST-2025-01-23',
    title: 'India vs England, 2nd Test',
    shortTitle: 'IND vs ENG',
    team1: 'India',
    team2: 'England',
    matchType: 'test',
    venue: 'Wankhede Stadium, Mumbai',
    startTime: new Date('2025-01-23T09:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-ENG-TEST-2025-01-31',
    title: 'India vs England, 3rd Test',
    shortTitle: 'IND vs ENG',
    team1: 'India',
    team2: 'England',
    matchType: 'test',
    venue: 'Eden Gardens, Kolkata',
    startTime: new Date('2025-01-31T09:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-AUS-TEST-2025-02-08',
    title: 'India vs Australia, 1st Test - Border-Gavaskar Trophy',
    shortTitle: 'IND vs AUS',
    team1: 'India',
    team2: 'Australia',
    matchType: 'test',
    venue: 'Rajiv Gandhi International Stadium, Hyderabad',
    startTime: new Date('2025-02-08T09:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-AUS-TEST-2025-02-16',
    title: 'India vs Australia, 2nd Test - Border-Gavaskar Trophy',
    shortTitle: 'IND vs AUS',
    team1: 'India',
    team2: 'Australia',
    matchType: 'test',
    venue: 'MA Chidambaram Stadium, Chennai',
    startTime: new Date('2025-02-16T09:30:00'),
    status: 'upcoming',
  },
  {
    matchKey: 'IND-AUS-TEST-2025-02-24',
    title: 'India vs Australia, 3rd Test - Border-Gavaskar Trophy',
    shortTitle: 'IND vs AUS',
    team1: 'India',
    team2: 'Australia',
    matchType: 'test',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    startTime: new Date('2025-02-24T09:30:00'),
    status: 'upcoming',
  }
];

console.log('Seeding 20 India matches...\n');

for (const match of indiaMatches) {
  try {
    await db.insert(schema.matches).values(match);
    console.log(`✓ Added: ${match.title} at ${match.venue}`);
  } catch (error) {
    console.log(`✗ Skipped: ${match.title} (already exists or error)`);
  }
}

console.log('\n✅ Successfully seeded India matches!');
await connection.end();
