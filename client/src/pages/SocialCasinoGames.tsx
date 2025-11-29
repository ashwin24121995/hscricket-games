import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";
import { Gamepad2, DollarSign, Trophy, BookOpen, Shield, CheckCircle, XCircle, Scale } from "lucide-react";

export default function SocialCasinoGames() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="About Social Casino Games"
        subtitle="Understanding our classification and what it means for you"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 mb-8 border-2 border-green-200">
              <div className="flex items-start gap-4 mb-4">
                <Gamepad2 className="w-12 h-12 text-green-600 flex-shrink-0" />
                <div>
                  <h2 className="text-3xl font-bold mb-3 text-gray-900">What is a Social Casino Game?</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    A <strong>Social Casino Game</strong> is a free-to-play digital platform that simulates casino-style or gaming experiences without involving real money wagering or offering real-world monetary prizes. These games are designed purely for entertainment, social interaction, and educational purposes.
                  </p>
                </div>
              </div>
            </div>

            {/* Why HS Cricket is Social Casino */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Why HS Cricket is Classified as a Social Casino Game</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-l-4 border-green-500">
                  <div className="text-4xl mb-4">🎮</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">Simulated Gaming Experience</h3>
                  <p className="text-gray-700">We simulate fantasy sports gameplay without real money stakes, similar to how social casino games simulate casino experiences.</p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-l-4 border-blue-500">
                  <div className="text-4xl mb-4">💰</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">Zero Real Money</h3>
                  <p className="text-gray-700">Players never deposit, wager, or win real money. All gameplay is 100% free with no financial transactions.</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border-l-4 border-purple-500">
                  <div className="text-4xl mb-4">🎓</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">Entertainment & Education</h3>
                  <p className="text-gray-700">Our primary purpose is to entertain and educate users about cricket strategy and fantasy sports.</p>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border-l-4 border-yellow-500">
                  <div className="text-4xl mb-4">🏆</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">Virtual Rewards Only</h3>
                  <p className="text-gray-700">Winners receive leaderboard rankings, badges, and glory—no cash prizes or items of monetary value.</p>
                </div>
              </div>
            </div>

            {/* Key Characteristics */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-6">
                <CheckCircle className="w-10 h-10 text-green-600 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-900 mt-1">Key Characteristics of Social Casino Games</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Free to Play</h4>
                    <p className="text-sm">No purchase necessary to access, play, or win. All features are available to everyone at no cost.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">No Real Money Prizes</h4>
                    <p className="text-sm">Winners do not receive cash, gift cards, or any items that can be exchanged for real-world value.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Entertainment Purpose</h4>
                    <p className="text-sm">Designed for fun, social interaction, and learning—not for profit or financial gain.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Virtual Currency</h4>
                    <p className="text-sm">Uses virtual credits or points that have no real-world monetary value and cannot be cashed out.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Skill-Based Gameplay</h4>
                    <p className="text-sm">Success depends on knowledge, strategy, and decision-making rather than pure chance.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* What HS Cricket is NOT */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-6">
                <XCircle className="w-10 h-10 text-red-600 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-900 mt-1">What HS Cricket is NOT</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start gap-3 bg-red-50 p-4 rounded-lg">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">NOT Real Money Gaming</h4>
                    <p className="text-sm">We do not involve any real money deposits, wagers, or payouts. This is not gambling or betting.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-red-50 p-4 rounded-lg">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">NOT a Skill-Gaming Platform (for money)</h4>
                    <p className="text-sm">While skill is involved, we do not offer cash prizes based on skill, distinguishing us from paid fantasy sports platforms.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-red-50 p-4 rounded-lg">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">NOT a Gambling Service</h4>
                    <p className="text-sm">There is no element of chance-based wagering for monetary gain. We are purely entertainment-focused.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-red-50 p-4 rounded-lg">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">NOT a Sweepstakes or Lottery</h4>
                    <p className="text-sm">We do not offer prize draws, sweepstakes, or lottery-style games with real-world rewards.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Legal Compliance */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-6">
                <Scale className="w-10 h-10 text-blue-600 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-900 mt-1">Legal Compliance & Regulations</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>As a Social Casino Game, HS Cricket operates within a specific legal framework:</p>
                <div className="bg-blue-50 p-6 rounded-lg space-y-3">
                  <div>
                    <h4 className="font-bold mb-2">✓ Compliant with Indian Laws</h4>
                    <p className="text-sm">Social Casino Games are legal in India as they do not involve real money gaming or gambling.</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">✓ No Gaming License Required</h4>
                    <p className="text-sm">Since we don't involve real money, we are not required to obtain gaming licenses like paid fantasy sports platforms.</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">✓ Age Restriction (18+)</h4>
                    <p className="text-sm">Despite being free, we maintain an 18+ age restriction to promote responsible gaming habits.</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">✓ State Restrictions</h4>
                    <p className="text-sm">We voluntarily restrict access in certain states (Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, Telangana) to ensure full compliance with local regulations.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-6">
                <Trophy className="w-10 h-10 text-green-600 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-900 mt-1">Benefits of Social Casino Games</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold mb-2">🎯 Risk-Free Learning</h4>
                  <p className="text-sm">Learn cricket strategy and fantasy sports without any financial risk.</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold mb-2">🤝 Social Interaction</h4>
                  <p className="text-sm">Connect with other cricket fans and compete in a friendly environment.</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold mb-2">📚 Educational Value</h4>
                  <p className="text-sm">Improve your cricket knowledge, player analysis, and strategic thinking.</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold mb-2">🎮 Pure Entertainment</h4>
                  <p className="text-sm">Enjoy the thrill of fantasy cricket without financial pressure or stress.</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold mb-2">⚖️ Equal Access</h4>
                  <p className="text-sm">Everyone has the same opportunities regardless of financial status.</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold mb-2">🛡️ Safe Environment</h4>
                  <p className="text-sm">No financial risks, scams, or payment-related concerns.</p>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Comparison: Social Casino vs. Real Money Gaming</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-4 font-bold text-gray-900 border-b-2 border-gray-300">Feature</th>
                      <th className="p-4 font-bold text-green-700 border-b-2 border-gray-300">Social Casino (HS Cricket)</th>
                      <th className="p-4 font-bold text-red-700 border-b-2 border-gray-300">Real Money Gaming</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-semibold">Entry Fee</td>
                      <td className="p-4 text-green-700">✓ Free</td>
                      <td className="p-4 text-red-700">✗ Paid</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="p-4 font-semibold">Prizes</td>
                      <td className="p-4 text-green-700">✓ Virtual (Glory, Rankings)</td>
                      <td className="p-4 text-red-700">✗ Real Money</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-semibold">Financial Risk</td>
                      <td className="p-4 text-green-700">✓ Zero Risk</td>
                      <td className="p-4 text-red-700">✗ High Risk</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="p-4 font-semibold">Purpose</td>
                      <td className="p-4 text-green-700">✓ Entertainment & Education</td>
                      <td className="p-4 text-red-700">✗ Profit & Gambling</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="p-4 font-semibold">Legal Status</td>
                      <td className="p-4 text-green-700">✓ Legal Nationwide*</td>
                      <td className="p-4 text-red-700">✗ Restricted in Many States</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="p-4 font-semibold">License Required</td>
                      <td className="p-4 text-green-700">✓ No</td>
                      <td className="p-4 text-red-700">✗ Yes</td>
                    </tr>
                  </tbody>
                </table>
                <p className="text-xs text-gray-600 mt-3">* Except voluntarily restricted states</p>
              </div>
            </div>

            {/* Important Notice */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">📢 Important Notice</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>HS Cricket is NOT a gambling or betting platform.</strong> We do not facilitate real money transactions, and there is no way to convert virtual achievements into cash or monetary rewards.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our classification as a Social Casino Game reflects our commitment to providing a safe, legal, and entertaining fantasy cricket experience that is accessible to everyone, regardless of financial means.
              </p>
              <p className="text-gray-700 leading-relaxed">
                If you're looking for real money fantasy sports, HS Cricket is not the right platform. We are purely for fun, learning, and social competition.
              </p>
            </div>

            {/* Contact CTA */}
            <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-3">Questions About Our Classification?</h3>
              <p className="text-lg mb-6">
                We're happy to explain more about Social Casino Games and how HS Cricket operates.
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                Contact Us →
              </a>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
