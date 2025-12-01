import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";
import { Heart, Clock, Brain, Users, Shield, AlertCircle, HelpCircle, Phone } from "lucide-react";

export default function ResponsibleGaming() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Responsible Gaming"
        subtitle="Play responsibly and maintain a healthy balance"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-xl mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Our Commitment to Responsible Gaming</h3>
              <p className="text-gray-700">
                While HS Cricket is a free-to-play platform with no real money involved, we are committed to promoting responsible gaming habits and ensuring that fantasy cricket remains a fun, educational, and healthy form of entertainment for all users.
              </p>
            </div>

            {/* Section 1 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">1. Age Restrictions (18+)</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>HS Cricket is strictly for users 18 years of age and above:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span><strong>Age Verification:</strong> All users must verify they are 18+ during registration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span><strong>Active Monitoring:</strong> We actively monitor and remove underage accounts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span><strong>Parental Responsibility:</strong> Parents and guardians should monitor children's internet usage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span><strong>Reporting:</strong> If you suspect an underage user, report to support@hscricket.com</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">2. Time Management</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>Maintain a healthy balance between fantasy cricket and other aspects of your life:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">⏰ Set Time Limits</h4>
                    <p className="text-sm">Decide how much time you'll spend on the platform each day and stick to it.</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🔄 Take Regular Breaks</h4>
                    <p className="text-sm">Step away from the screen every hour, especially during extended sessions.</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">⚖️ Balance Priorities</h4>
                    <p className="text-sm">Don't let fantasy cricket interfere with work, studies, family, or relationships.</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🎮 Entertainment, Not Obligation</h4>
                    <p className="text-sm">Remember that this is entertainment. You're not obligated to participate in every challenge.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Brain className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">3. Emotional Well-being</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>Keep gaming fun, positive, and stress-free:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Don't Take Losses Personally:</strong> Outcomes involve luck and unpredictability. Don't let poor performance affect your mood or self-esteem.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Manage Frustration:</strong> If you feel frustrated or stressed, take a break. Come back when you're in a better mindset.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Celebrate Learning:</strong> Focus on improving your cricket knowledge and strategic thinking, not just winning.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Avoid Obsession:</strong> If you find yourself constantly thinking about contests or checking scores, it may be time to step back.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">4. Social Responsibility</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>Be a positive member of the HS Cricket community:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span><strong>Respect Other Users:</strong> Treat fellow players with respect and sportsmanship</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span><strong>Avoid Toxic Behavior:</strong> Don't engage in harassment, bullying, or negative interactions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span><strong>Encourage Others:</strong> Support new players and help them learn</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span><strong>Report Issues:</strong> Help us maintain a safe environment by reporting violations</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">5. Warning Signs</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>Watch for these signs that your gaming habits may be becoming unhealthy:</p>
                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg space-y-2">
                  <p className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">⚠️</span>
                    <span>Spending excessive time on the platform at the expense of other responsibilities</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">⚠️</span>
                    <span>Feeling anxious, irritable, or restless when not playing</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">⚠️</span>
                    <span>Neglecting work, studies, family, or social activities</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">⚠️</span>
                    <span>Lying to others about how much time you spend on the platform</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">⚠️</span>
                    <span>Using the platform to escape from problems or negative feelings</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">⚠️</span>
                    <span>Continuing to play despite negative consequences</span>
                  </p>
                </div>
                <p className="mt-4 font-semibold">If you recognize these signs, consider taking a break or seeking support.</p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <HelpCircle className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">6. Self-Help Tools</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>We provide tools to help you maintain control:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🚪 Account Deletion</h4>
                    <p className="text-sm">You can permanently delete your account at any time by contacting support.</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">⏸️ Take a Break</h4>
                    <p className="text-sm">Request a temporary account suspension (cooling-off period) if you need time away.</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">📊 Activity Tracking</h4>
                    <p className="text-sm">Monitor your usage patterns through your account dashboard.</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🔔 Reminders</h4>
                    <p className="text-sm">Set up time reminders to help you manage your sessions.</p>
                  </div>
                </div>
                <p className="text-sm mt-4">To request any of these tools, contact support@hscricket.com</p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">7. Support Resources</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>If you or someone you know needs help with gaming-related issues, these resources can provide support:</p>
                <div className="bg-blue-50 p-4 rounded-lg space-y-3">
                  <div>
                    <h4 className="font-bold">National Mental Health Helpline (India)</h4>
                    <p className="text-sm">Phone: 1800-599-0019 (Toll-Free)</p>
                    <p className="text-sm">Available 24/7 for mental health support</p>
                  </div>
                  <div>
                    <h4 className="font-bold">Vandrevala Foundation</h4>
                    <p className="text-sm">Phone: 1860-2662-345 / 1800-2333-330</p>
                    <p className="text-sm">Mental health support and counseling</p>
                  </div>
                  <div>
                    <h4 className="font-bold">HS Cricket Support</h4>
                    <p className="text-sm">Email: support@hscricket.com</p>
                    <p className="text-sm">For platform-related concerns and self-exclusion requests</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Important Message */}
            <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">💚 Your Well-being Matters</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                At HS Cricket, we believe that fantasy cricket should be a fun, educational, and positive experience. We are committed to promoting responsible gaming and supporting our users' well-being.
              </p>
              <p className="text-gray-700 leading-relaxed">
                If you ever feel that your gaming habits are becoming problematic, please don't hesitate to reach out for help. We're here to support you.
              </p>
            </div>

            {/* Contact CTA */}
            <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-3">Need Help or Support?</h3>
              <p className="text-lg mb-6">
                Our team is here to assist you with any concerns about responsible gaming.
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
