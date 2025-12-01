import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";
import { Shield, Users, Eye, Ban, AlertTriangle, CheckCircle, Scale, Target } from "lucide-react";

export default function FairPlayPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Fair Play Policy"
        subtitle="Ensuring a level playing field for all users"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-xl mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Our Commitment to Fair Play</h3>
              <p className="text-gray-700">
                At HS Cricket, we are committed to creating a fair, transparent, and enjoyable experience for all users. This Fair Play Policy outlines our principles, rules, and enforcement mechanisms to ensure everyone competes on equal terms.
              </p>
            </div>

            {/* Section 1 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">1. Equal Opportunity for All</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>Every user on HS Cricket has access to the same features, information, and opportunities. We ensure fairness through:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">✓ No Premium Tiers</h4>
                    <p className="text-sm">All features are free. No paid advantages or premium memberships.</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">✓ No Hidden Information</h4>
                    <p className="text-sm">All player stats, match data, and scoring rules are publicly available.</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">✓ Equal Credit Budgets</h4>
                    <p className="text-sm">Everyone gets the same 100-credit budget for team creation.</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">✓ Same Challenge Access</h4>
                    <p className="text-sm">All users can join any challenge without restrictions.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">2. Transparent Scoring System</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>Our scoring system is completely transparent and fair:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Real Match Data:</strong> Points are based entirely on verified real match performance from official cricket sources</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Publicly Documented:</strong> All scoring rules are clearly explained on our "How To Play" page</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Consistent Application:</strong> The same scoring rules apply to all users without exceptions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Real-Time Updates:</strong> Scores are calculated and updated automatically during matches</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>No Manual Intervention:</strong> Automated systems prevent human bias or manipulation</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Ban className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">3. Prohibited Practices</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p className="font-semibold">The following actions are strictly prohibited and violate our Fair Play Policy:</p>
                <div className="space-y-3">
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <h4 className="font-bold text-red-800 mb-1">❌ Multiple Accounts</h4>
                    <p className="text-sm">Creating or operating multiple accounts to gain unfair advantages, circumvent restrictions, or manipulate challenge outcomes.</p>
                  </div>
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <h4 className="font-bold text-red-800 mb-1">❌ Automation & Bots</h4>
                    <p className="text-sm">Using automated systems, scripts, bots, or any software to access the Platform, create teams, or participate in challenges.</p>
                  </div>
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <h4 className="font-bold text-red-800 mb-1">❌ Collusion</h4>
                    <p className="text-sm">Coordinating with other users to manipulate challenge results, share insider information, or gain unfair advantages.</p>
                  </div>
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <h4 className="font-bold text-red-800 mb-1">❌ Exploitation</h4>
                    <p className="text-sm">Exploiting bugs, glitches, vulnerabilities, or unintended features to gain advantages or manipulate scoring.</p>
                  </div>
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <h4 className="font-bold text-red-800 mb-1">❌ Account Sharing</h4>
                    <p className="text-sm">Sharing login credentials, allowing others to access your account, or accessing another user's account.</p>
                  </div>
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <h4 className="font-bold text-red-800 mb-1">❌ Data Scraping</h4>
                    <p className="text-sm">Scraping, crawling, or extracting data from the Platform using automated means without authorization.</p>
                  </div>
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <h4 className="font-bold text-red-800 mb-1">❌ Manipulation</h4>
                    <p className="text-sm">Attempting to manipulate leaderboards, challenge rankings, or scoring through any deceptive means.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">4. Detection and Monitoring</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>We actively monitor for fair play violations using advanced detection systems:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🤖 Automated Detection</h4>
                    <p className="text-sm">Machine learning algorithms identify suspicious patterns and anomalies in user behavior.</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">📊 Behavioral Analysis</h4>
                    <p className="text-sm">We analyze user activity patterns to detect automation, collusion, or manipulation.</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🔍 Manual Reviews</h4>
                    <p className="text-sm">Our team conducts manual reviews of flagged accounts and suspicious activity.</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">📢 User Reports</h4>
                    <p className="text-sm">We investigate reports from the community about suspected violations.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">5. Enforcement and Penalties</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>Violations of our Fair Play Policy will result in appropriate penalties based on severity:</p>
                <div className="space-y-3">
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg">
                    <h4 className="font-bold mb-1">⚠️ First Offense (Minor)</h4>
                    <p className="text-sm">Warning notification and educational guidance on fair play rules.</p>
                  </div>
                  <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-lg">
                    <h4 className="font-bold mb-1">⚠️ Second Offense or Moderate Violation</h4>
                    <p className="text-sm">Temporary account suspension (7-30 days) and removal from ongoing contests.</p>
                  </div>
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <h4 className="font-bold mb-1">🚫 Serious or Repeated Violations</h4>
                    <p className="text-sm">Permanent account termination, IP ban, and forfeiture of all rankings and achievements.</p>
                  </div>
                </div>
                <p className="mt-4 text-sm bg-gray-50 p-4 rounded-lg">
                  <strong>Note:</strong> We reserve the right to take immediate action, including permanent termination, for severe violations such as fraud, hacking attempts, or coordinated manipulation schemes.
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Scale className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">6. Appeals Process</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>If you believe your account was penalized in error, you may appeal:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">1.</span>
                    <span>Submit an appeal to support@hscricket.com within 7 days of the penalty</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">2.</span>
                    <span>Provide detailed information and any relevant evidence</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">3.</span>
                    <span>Our team will review your appeal within 5-7 business days</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">4.</span>
                    <span>You will receive a final decision via email</span>
                  </li>
                </ul>
                <p className="mt-3 text-sm">Appeal decisions are final and binding. We do not accept repeated appeals for the same incident.</p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">7. Reporting Violations</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>Help us maintain a fair environment by reporting suspected violations:</p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="mb-2"><strong>How to Report:</strong></p>
                  <ul className="space-y-1 text-sm ml-4">
                    <li>• Email: fairplay@hscricket.com</li>
                    <li>• Subject: "Fair Play Violation Report"</li>
                    <li>• Include: Username, date/time, description, and any evidence</li>
                  </ul>
                </div>
                <p className="text-sm mt-3">All reports are confidential. We do not tolerate retaliation against users who report violations in good faith.</p>
              </div>
            </div>

            {/* Important Notice */}
            <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🏆 Play Fair, Play Fun</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Fair play is the foundation of a great gaming experience. When everyone plays by the rules, contests are more competitive, exciting, and rewarding for all participants.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Thank you for being part of our community and helping us maintain a fair and enjoyable platform for all users!
              </p>
            </div>

            {/* Contact CTA */}
            <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-3">Questions About Fair Play?</h3>
              <p className="text-lg mb-6">
                Our team is here to help clarify our policies and address your concerns.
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
