import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";

export default function SocialCasinoGames() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="About Social Casino Games"
        titleHighlight="Social Casino Games"
        subtitle="Understanding our classification and what it means for you"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 mb-12 border-2 border-green-200">
              <h2 className="text-3xl font-bold mb-4">What is a Social Casino Game?</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                A <strong>Social Casino Game</strong> is a free-to-play digital platform that simulates casino-style or gaming experiences without involving real money wagering or offering real-world monetary prizes. These games are designed purely for entertainment and educational purposes.
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <h2>Why HS Cricket is Classified as a Social Casino Game</h2>
              <p>HS Cricket falls under the Social Casino Game category because:</p>

              <div className="grid md:grid-cols-2 gap-6 not-prose my-8">
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-500">
                  <div className="text-4xl mb-4">🎮</div>
                  <h3 className="text-xl font-bold mb-3">Simulated Gaming</h3>
                  <p className="text-gray-700">We simulate fantasy sports gameplay without real money stakes, similar to how social casino games simulate casino experiences.</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500">
                  <div className="text-4xl mb-4">🎁</div>
                  <h3 className="text-xl font-bold mb-3">No Real Money</h3>
                  <p className="text-gray-700">Players never deposit, wager, or win real money. All gameplay is completely free.</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-purple-500">
                  <div className="text-4xl mb-4">🏆</div>
                  <h3 className="text-xl font-bold mb-3">Virtual Rewards Only</h3>
                  <p className="text-gray-700">Prizes are limited to leaderboard rankings, virtual achievements, and recognition - no real-world value.</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-orange-500">
                  <div className="text-4xl mb-4">🎓</div>
                  <h3 className="text-xl font-bold mb-3">Educational Purpose</h3>
                  <p className="text-gray-700">Designed to teach strategy, cricket knowledge, and analytical thinking rather than gambling mechanics.</p>
                </div>
              </div>

              <h2>Key Characteristics of Social Casino Games</h2>
              <div className="bg-slate-50 rounded-xl p-6 my-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span><strong>Free-to-Play Model:</strong> No payment required to access or enjoy the full experience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span><strong>No Real Money Prizes:</strong> Winners receive recognition, not cash or monetary rewards</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span><strong>Entertainment Focus:</strong> Designed for fun and skill development, not profit</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span><strong>Social Interaction:</strong> Emphasis on community, competition, and shared experiences</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span><strong>Age Restricted:</strong> Limited to users 18+ for responsible gaming</span>
                  </li>
                </ul>
              </div>

              <h2>How Social Casino Games Differ from Real Money Gaming</h2>
              <div className="overflow-x-auto my-8">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-300 p-4 text-left">Aspect</th>
                      <th className="border border-slate-300 p-4 text-left">Social Casino Games (HS Cricket)</th>
                      <th className="border border-slate-300 p-4 text-left">Real Money Gaming</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-slate-300 p-4 font-semibold">Cost to Play</td>
                      <td className="border border-slate-300 p-4 bg-green-50">100% Free</td>
                      <td className="border border-slate-300 p-4">Requires deposits/entry fees</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-300 p-4 font-semibold">Prizes</td>
                      <td className="border border-slate-300 p-4 bg-green-50">Virtual rewards, rankings</td>
                      <td className="border border-slate-300 p-4">Cash prizes</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-300 p-4 font-semibold">Financial Risk</td>
                      <td className="border border-slate-300 p-4 bg-green-50">Zero risk</td>
                      <td className="border border-slate-300 p-4">Can lose money</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-300 p-4 font-semibold">Primary Purpose</td>
                      <td className="border border-slate-300 p-4 bg-green-50">Entertainment & Education</td>
                      <td className="border border-slate-300 p-4">Profit/winnings</td>
                    </tr>
                    <tr>
                      <td className="border border-slate-300 p-4 font-semibold">Regulation</td>
                      <td className="border border-slate-300 p-4 bg-green-50">Voluntary compliance</td>
                      <td className="border border-slate-300 p-4">Strict gambling regulations</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Benefits of Social Casino Games</h2>
              <p>Social Casino Games like HS Cricket offer several advantages:</p>
              <ul>
                <li><strong>No Financial Pressure:</strong> Enjoy the thrill of competition without risking money</li>
                <li><strong>Skill Development:</strong> Learn strategy, analysis, and decision-making</li>
                <li><strong>Safe Environment:</strong> No addiction risks associated with real money gambling</li>
                <li><strong>Inclusive Access:</strong> Everyone can participate regardless of financial means</li>
                <li><strong>Pure Entertainment:</strong> Focus on fun and learning, not monetary gains</li>
              </ul>

              <h2>Our Commitment</h2>
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 my-8 border-l-4 border-green-500">
                <p className="text-lg leading-relaxed mb-4">
                  As a Social Casino Game, HS Cricket is committed to providing a safe, fair, and enjoyable fantasy cricket experience that prioritizes entertainment and education over profit. We maintain strict age verification, geographic restrictions, and responsible gaming practices to ensure our platform remains a positive force in the fantasy sports community.
                </p>
                <p className="text-lg leading-relaxed font-semibold text-green-700">
                  We're proud to offer a completely free alternative to real money gaming platforms, making fantasy cricket accessible to everyone who loves the sport.
                </p>
              </div>

              <h2>Questions?</h2>
              <p>If you have questions about our Social Casino Game classification or how HS Cricket operates, please visit our <a href="/faq" className="text-green-600 hover:text-green-700">FAQ page</a> or <a href="/contact" className="text-green-600 hover:text-green-700">contact us</a>.</p>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
