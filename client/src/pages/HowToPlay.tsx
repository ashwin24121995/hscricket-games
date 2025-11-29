import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";

export default function HowToPlay() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="How To Play"
        subtitle="Master fantasy cricket in 3 simple steps"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Steps */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="bg-white rounded-2xl p-8 shadow-xl text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">
                  1
                </div>
                <h3 className="text-2xl font-bold mb-4">Create Your Team</h3>
                <p className="text-gray-700 leading-relaxed">
                  Select 11 players from upcoming matches within a 100 credits budget. Choose wisely - each player has a different credit value based on their recent performance.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-xl text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">
                  2
                </div>
                <h3 className="text-2xl font-bold mb-4">Join Contests</h3>
                <p className="text-gray-700 leading-relaxed">
                  Enter free contests with your team. Compete against other players and see how your strategic choices stack up against the community.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-xl text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6">
                  3
                </div>
                <h3 className="text-2xl font-bold mb-4">Compete & Learn</h3>
                <p className="text-gray-700 leading-relaxed">
                  Earn points based on real match performance. Climb the leaderboard, earn glory, and improve your cricket knowledge with every match!
                </p>
              </div>
            </div>

            {/* Detailed Guide */}
            <div className="prose prose-lg max-w-none">
              <h2>Detailed Guide</h2>

              <h3>Team Composition</h3>
              <p>Your 11-player team must include:</p>
              <ul>
                <li><strong>1-4 Wicketkeepers (WK)</strong></li>
                <li><strong>3-6 Batsmen (BAT)</strong></li>
                <li><strong>1-4 All-Rounders (AR)</strong></li>
                <li><strong>3-6 Bowlers (BOWL)</strong></li>
              </ul>
              <p>You can select a maximum of 7 players from a single team.</p>

              <h3>Captain & Vice-Captain</h3>
              <p>After selecting your 11 players:</p>
              <ul>
                <li><strong>Captain:</strong> Earns 2x points</li>
                <li><strong>Vice-Captain:</strong> Earns 1.5x points</li>
              </ul>
              <p>Choose wisely - your captain and vice-captain choices can make or break your team's performance!</p>

              <h3>Scoring System</h3>
              <div className="bg-slate-50 rounded-xl p-6 my-6">
                <h4 className="text-xl font-bold mb-4">Batting Points</h4>
                <ul className="space-y-2">
                  <li>Run: +1 point</li>
                  <li>Boundary (4): +1 bonus point</li>
                  <li>Over Boundary (6): +2 bonus points</li>
                  <li>Half-century (50 runs): +8 bonus points</li>
                  <li>Century (100 runs): +16 bonus points</li>
                  <li>Dismissal for a duck (0 runs): -2 points</li>
                </ul>

                <h4 className="text-xl font-bold mb-4 mt-6">Bowling Points</h4>
                <ul className="space-y-2">
                  <li>Wicket: +25 points</li>
                  <li>3 wickets: +4 bonus points</li>
                  <li>4 wickets: +8 bonus points</li>
                  <li>5 wickets: +16 bonus points</li>
                  <li>Maiden over: +12 points</li>
                </ul>

                <h4 className="text-xl font-bold mb-4 mt-6">Fielding Points</h4>
                <ul className="space-y-2">
                  <li>Catch: +8 points</li>
                  <li>3 catches: +4 bonus points</li>
                  <li>Stumping: +12 points</li>
                  <li>Run out: +6 points</li>
                </ul>

                <h4 className="text-xl font-bold mb-4 mt-6">Economy & Strike Rate</h4>
                <ul className="space-y-2">
                  <li>Economy rate below 5 (min 2 overs): +6 points</li>
                  <li>Economy rate 5-6: +4 points</li>
                  <li>Strike rate above 170 (min 10 balls): +6 points</li>
                  <li>Strike rate 150-170: +4 points</li>
                </ul>
              </div>

              <h3>Match Types</h3>
              <p>HS Cricket supports all major cricket formats:</p>
              <ul>
                <li><strong>T20:</strong> Fast-paced, high-scoring matches</li>
                <li><strong>ODI:</strong> Balanced format with strategic depth</li>
                <li><strong>Test:</strong> Long-form cricket with multiple innings</li>
              </ul>

              <h3>Tips for Success</h3>
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 my-6">
                <ul className="space-y-3">
                  <li>✓ <strong>Research player form:</strong> Check recent performances and stats</li>
                  <li>✓ <strong>Consider match conditions:</strong> Pitch type, weather, venue history</li>
                  <li>✓ <strong>Balance your team:</strong> Don't overload on batsmen or bowlers</li>
                  <li>✓ <strong>Captain wisely:</strong> Choose players likely to have high impact</li>
                  <li>✓ <strong>Monitor team news:</strong> Last-minute changes can affect performance</li>
                  <li>✓ <strong>Learn from results:</strong> Analyze what worked and what didn't</li>
                </ul>
              </div>

              <h3>Editing Your Team</h3>
              <p>You can edit your team until the match starts. Once the first ball is bowled, teams are locked and cannot be changed.</p>

              <h3>Multiple Teams</h3>
              <p>You can create multiple teams for the same match with different player combinations and strategies. Test different approaches and see which works best!</p>

              <h2>Ready to Play?</h2>
              <p className="text-lg">
                Now that you understand the basics, it's time to create your first team and join the action! Remember, HS Cricket is all about learning, strategy, and having fun - there's no real money involved, so feel free to experiment and develop your skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
