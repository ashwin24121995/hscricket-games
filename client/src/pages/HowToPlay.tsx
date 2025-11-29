import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";
import { Trophy, Users, Target, Shield, Zap, Award } from "lucide-react";

export default function HowToPlay() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="How To Play"
        subtitle="Master fantasy cricket in 3 simple steps"
      />

      {/* Quick Steps */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg border-2 border-green-200">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                  1
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center text-gray-900">Create Your Team</h3>
                <p className="text-gray-700 leading-relaxed text-center">
                  Select 11 players from upcoming matches within a 100 credits budget. Choose wisely - each player has a different credit value based on their recent performance.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg border-2 border-blue-200">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                  2
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center text-gray-900">Join Contests</h3>
                <p className="text-gray-700 leading-relaxed text-center">
                  Enter free contests with your team. Compete against other players and see how your strategic choices stack up against the community.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 shadow-lg border-2 border-purple-200">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                  3
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center text-gray-900">Compete & Learn</h3>
                <p className="text-gray-700 leading-relaxed text-center">
                  Earn points based on real match performance. Climb the leaderboard, earn glory, and improve your cricket knowledge with every match!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Composition */}
      <section className="py-16 bg-gradient-to-r from-slate-50 to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Users className="w-10 h-10 text-green-600" />
              <h2 className="text-4xl font-bold text-gray-900">Team Composition</h2>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <p className="text-lg text-gray-700 mb-6">Your 11-player team must include:</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6 border-l-4 border-yellow-500">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">🧤 Wicketkeepers (WK)</h4>
                  <p className="text-gray-700">Select 1-4 wicketkeepers</p>
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border-l-4 border-blue-500">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">🏏 Batsmen (BAT)</h4>
                  <p className="text-gray-700">Select 3-6 batsmen</p>
                </div>
                
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6 border-l-4 border-purple-500">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">⚡ All-Rounders (AR)</h4>
                  <p className="text-gray-700">Select 1-4 all-rounders</p>
                </div>
                
                <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-xl p-6 border-l-4 border-red-500">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">🎯 Bowlers (BOWL)</h4>
                  <p className="text-gray-700">Select 3-6 bowlers</p>
                </div>
              </div>
              
              <div className="mt-8 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-300">
                <p className="text-lg font-semibold text-gray-900">
                  ⚠️ Important: You can select a maximum of 7 players from a single team
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Captain & Vice-Captain */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="w-10 h-10 text-green-600" />
              <h2 className="text-4xl font-bold text-gray-900">Captain & Vice-Captain</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-8 shadow-xl text-white">
                <div className="text-6xl mb-4">👑</div>
                <h3 className="text-3xl font-bold mb-4">Captain</h3>
                <p className="text-2xl font-bold mb-2">Earns 2x Points</p>
                <p className="text-yellow-100">
                  Your captain choice is crucial - they'll earn double points for every action!
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-600 to-gray-800 rounded-2xl p-8 shadow-xl text-white">
                <div className="text-6xl mb-4">🥈</div>
                <h3 className="text-3xl font-bold mb-4">Vice-Captain</h3>
                <p className="text-2xl font-bold mb-2">Earns 1.5x Points</p>
                <p className="text-gray-300">
                  Your vice-captain provides a 50% bonus - choose a reliable performer!
                </p>
              </div>
            </div>
            
            <div className="mt-8 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 border-2 border-red-200">
              <p className="text-lg text-gray-900 text-center">
                <strong>Pro Tip:</strong> Your captain and vice-captain choices can make or break your team's performance!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scoring System */}
      <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8 justify-center">
              <Target className="w-10 h-10 text-green-400" />
              <h2 className="text-4xl font-bold">Scoring System</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Batting */}
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-3xl">🏏</span> Batting Points
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Run</span>
                    <span className="font-bold text-green-300">+1</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Boundary (4)</span>
                    <span className="font-bold text-green-300">+1 bonus</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Six (6)</span>
                    <span className="font-bold text-green-300">+2 bonus</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Half-century</span>
                    <span className="font-bold text-green-300">+8 bonus</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Century</span>
                    <span className="font-bold text-green-300">+16 bonus</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Duck</span>
                    <span className="font-bold text-red-300">-2</span>
                  </div>
                </div>
              </div>

              {/* Bowling */}
              <div className="bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-3xl">🎯</span> Bowling Points
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Wicket</span>
                    <span className="font-bold text-green-300">+25</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>3 Wickets</span>
                    <span className="font-bold text-green-300">+4 bonus</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>4 Wickets</span>
                    <span className="font-bold text-green-300">+8 bonus</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>5 Wickets</span>
                    <span className="font-bold text-green-300">+16 bonus</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Maiden Over</span>
                    <span className="font-bold text-green-300">+12</span>
                  </div>
                </div>
              </div>

              {/* Fielding */}
              <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-3xl">🧤</span> Fielding Points
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Catch</span>
                    <span className="font-bold text-green-300">+8</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>3 Catches</span>
                    <span className="font-bold text-green-300">+4 bonus</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Stumping</span>
                    <span className="font-bold text-green-300">+12</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/10 rounded-lg p-3">
                    <span>Run Out</span>
                    <span className="font-bold text-green-300">+6</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Economy & Strike Rate */}
            <div className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Zap className="w-8 h-8" /> Economy & Strike Rate Bonuses
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xl font-bold mb-4">🎳 Bowling Economy</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between bg-white/10 rounded-lg p-3">
                      <span>Economy &lt; 5 (min 2 overs)</span>
                      <span className="font-bold">+6</span>
                    </div>
                    <div className="flex justify-between bg-white/10 rounded-lg p-3">
                      <span>Economy 5-6</span>
                      <span className="font-bold">+4</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-4">⚡ Batting Strike Rate</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between bg-white/10 rounded-lg p-3">
                      <span>Strike Rate &gt; 170 (min 10 balls)</span>
                      <span className="font-bold">+6</span>
                    </div>
                    <div className="flex justify-between bg-white/10 rounded-lg p-3">
                      <span>Strike Rate 150-170</span>
                      <span className="font-bold">+4</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Match Types */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Shield className="w-10 h-10 text-green-600" />
              <h2 className="text-4xl font-bold text-gray-900">Match Formats</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 shadow-lg border-2 border-orange-300">
                <h3 className="text-3xl font-bold mb-4 text-orange-700">T20</h3>
                <p className="text-gray-700 text-lg">
                  Fast-paced, high-scoring matches with explosive action in just 20 overs per side
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg border-2 border-blue-300">
                <h3 className="text-3xl font-bold mb-4 text-blue-700">ODI</h3>
                <p className="text-gray-700 text-lg">
                  Balanced 50-over format with strategic depth and varied gameplay
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg border-2 border-green-300">
                <h3 className="text-3xl font-bold mb-4 text-green-700">Test</h3>
                <p className="text-gray-700 text-lg">
                  Long-form cricket with multiple innings, ultimate test of skill and endurance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips for Success */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-10 h-10 text-green-600" />
              <h2 className="text-4xl font-bold text-gray-900">Tips for Success</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-500">
                <h4 className="text-xl font-bold mb-2 text-gray-900">✓ Research Player Form</h4>
                <p className="text-gray-700">Check recent performances and stats before selection</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500">
                <h4 className="text-xl font-bold mb-2 text-gray-900">✓ Consider Match Conditions</h4>
                <p className="text-gray-700">Pitch type, weather, and venue history matter</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-purple-500">
                <h4 className="text-xl font-bold mb-2 text-gray-900">✓ Balance Your Team</h4>
                <p className="text-gray-700">Don't overload on batsmen or bowlers</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-orange-500">
                <h4 className="text-xl font-bold mb-2 text-gray-900">✓ Captain Wisely</h4>
                <p className="text-gray-700">Choose players likely to have high impact</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-red-500">
                <h4 className="text-xl font-bold mb-2 text-gray-900">✓ Monitor Team News</h4>
                <p className="text-gray-700">Last-minute changes can affect performance</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-pink-500">
                <h4 className="text-xl font-bold mb-2 text-gray-900">✓ Learn from Results</h4>
                <p className="text-gray-700">Analyze what worked and what didn't</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-slate-100 to-gray-100 rounded-2xl p-8 shadow-lg mb-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">📝 Editing Your Team</h3>
              <p className="text-lg text-gray-700">
                You can edit your team until the match starts. Once the first ball is bowled, teams are locked and cannot be changed.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-8 shadow-lg mb-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">🔄 Multiple Teams</h3>
              <p className="text-lg text-gray-700">
                You can create multiple teams for the same match with different player combinations and strategies. Test different approaches and see which works best!
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-10 shadow-2xl text-center text-white">
              <h2 className="text-3xl font-bold mb-4">Ready to Play?</h2>
              <p className="text-xl mb-6">
                Now that you understand the basics, it's time to create your first team and join the action!
              </p>
              <p className="text-lg text-green-100">
                Remember, HS Cricket is all about learning, strategy, and having fun - there's no real money involved, so feel free to experiment and develop your skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
