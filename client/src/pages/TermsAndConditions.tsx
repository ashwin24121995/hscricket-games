import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";
import { FileText, Shield, AlertCircle, Users, Lock, Ban, Copyright, AlertTriangle, RefreshCw, Mail, Trophy, Gavel, UserX, Clock } from "lucide-react";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Terms & Conditions"
        subtitle="Complete terms governing your use of HS Cricket platform"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-xl mb-8">
              <p className="text-gray-700 font-medium">
                <strong>Last Updated:</strong> November 30, 2024
              </p>
              <p className="text-gray-600 mt-2">
                These Terms and Conditions constitute a legally binding agreement between you and HS Cricket. By accessing or using our platform, you acknowledge that you have read, understood, and agree to be bound by these terms.
              </p>
            </div>

            {/* Section 1 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">1. Definitions and Interpretation</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p><strong>"Platform"</strong> refers to the HS Cricket website, mobile applications, and all related services.</p>
                <p><strong>"User"</strong> or <strong>"You"</strong> refers to any individual accessing or using the Platform.</p>
                <p><strong>"We"</strong>, <strong>"Us"</strong>, or <strong>"HS Cricket"</strong> refers to the platform operator.</p>
                <p><strong>"Challenge"</strong> refers to fantasy cricket competitions organized on the Platform.</p>
                <p><strong>"Team"</strong> refers to the virtual cricket team created by a User for participation in Challenges.</p>
                <p><strong>"Credits"</strong> refers to the virtual budget allocation (100 credits) used for team creation.</p>
                <p><strong>"Educational Platform"</strong> refers to a free learning platform that helps users develop cricket strategy and team management skills without involving real money transactions.</p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">2. Eligibility and Registration</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">2.1 Age Requirement</h3>
                  <p>You must be at least 18 years of age to register and use HS Cricket. By creating an account, you represent and warrant that you are 18 years or older. We reserve the right to request proof of age at any time.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">2.2 Geographic Restrictions</h3>
                  <p>HS Cricket is not available to residents of the following Indian states: Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, and Telangana. By using the Platform, you confirm that you are not a resident of these restricted states.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">2.3 Account Registration</h3>
                  <p>To use HS Cricket, you must create an account by providing accurate, current, and complete information including your name, email address, and date of birth. You agree to update this information promptly if it changes.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">2.4 Account Security</h3>
                  <p>You are solely responsible for maintaining the confidentiality of your account credentials. You must not share your password with anyone. You agree to immediately notify us of any unauthorized use of your account or any other breach of security.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">2.5 One Account Per Person</h3>
                  <p>Each User is permitted only one account. Creating multiple accounts to gain unfair advantages is strictly prohibited and will result in account suspension or termination.</p>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">3. Nature of Service - Educational Platform</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">3.1 No Real Money Gaming</h3>
                  <p>HS Cricket is a <strong>free educational platform</strong>. The Platform does NOT involve any real money deposits, payments, or monetary transactions. All challenges are completely free to enter and participate in.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">3.2 No Financial Benefits</h3>
                  <p>Participants do NOT receive any financial benefits or monetary compensation. Recognition is limited to leaderboard rankings, badges, glory, and bragging rights within the Platform community.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">3.3 Entertainment and Educational Purpose</h3>
                  <p>HS Cricket is provided solely for entertainment and educational purposes. The Platform is designed to help users learn about cricket, improve their strategic thinking, and enjoy fantasy sports in a risk-free environment.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">3.4 Virtual Currency</h3>
                  <p>The "credits" used for team building are virtual and have no real-world value. They cannot be exchanged for money, goods, or services outside the Platform.</p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">4. Contest Rules and Gameplay</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">4.1 Team Creation</h3>
                  <p>Users must create a team of 11 players within a 100-credit budget. Team composition must follow the specified rules: 1-4 Wicketkeepers, 3-6 Batsmen, 1-4 All-Rounders, and 3-6 Bowlers. A maximum of 7 players can be selected from a single team.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">4.2 Captain and Vice-Captain</h3>
                  <p>Users must designate one Captain (who earns 2x points) and one Vice-Captain (who earns 1.5x points). These selections significantly impact team performance and cannot be changed after the match begins.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">4.3 Team Editing</h3>
                  <p>Teams can be edited until the match starts. Once the first ball is bowled, all teams are locked and no further changes are permitted.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">4.4 Multiple Teams</h3>
                  <p>Users may create multiple teams for the same match with different player combinations. There is no limit on the number of teams a User can create.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">4.5 Scoring System</h3>
                  <p>Points are awarded based on real match performance as detailed in our "How To Play" page. The scoring system is automated and based on verified data from official cricket sources.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">4.6 Contest Results</h3>
                  <p>Contest results are calculated automatically based on player performance. Final standings are confirmed shortly after match completion. In case of tied scores, the team created first will be ranked higher.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">4.7 Abandoned or Cancelled Matches</h3>
                  <p>If a match is abandoned, cancelled, or does not produce a result, all contests related to that match will be void. No points will be awarded.</p>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Ban className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">5. Prohibited Conduct</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p className="font-semibold">You agree NOT to engage in any of the following prohibited activities:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Use automated systems, bots, scripts, or any other means to access or interact with the Platform</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Attempt to manipulate, exploit, or interfere with the scoring system, challenge mechanics, or Platform functionality</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Create multiple accounts to gain unfair advantages or circumvent restrictions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Collude with other users to manipulate challenge outcomes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Harass, threaten, abuse, or harm other users</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Upload or transmit viruses, malware, or any other malicious code</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Attempt to gain unauthorized access to any portion of the Platform or other users' accounts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Use the Platform for any illegal purpose or in violation of any applicable laws or regulations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Reverse engineer, decompile, or disassemble any part of the Platform</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Scrape, crawl, or use any automated means to collect data from the Platform</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>Impersonate any person or entity, or falsely state or misrepresent your affiliation with any person or entity</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <UserX className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">6. Account Suspension and Termination</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">6.1 Our Right to Suspend or Terminate</h3>
                  <p>We reserve the right to suspend or terminate your account at any time, with or without notice, for any reason including but not limited to: violation of these Terms, suspicious activity, fraudulent behavior, or use of the Platform in a manner that could damage our reputation or operations.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">6.2 Your Right to Terminate</h3>
                  <p>You may terminate your account at any time by contacting us at support@hscricket.com. Upon termination, you will lose access to all challenge history, leaderboard rankings, and any virtual achievements.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">6.3 Effect of Termination</h3>
                  <p>Upon termination of your account, all rights granted to you under these Terms will immediately cease. Provisions that by their nature should survive termination (including intellectual property rights, disclaimers, and limitations of liability) will continue to apply.</p>
                </div>
              </div>
            </div>

            {/* Section 7 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Copyright className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">7. Intellectual Property Rights</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">7.1 Platform Ownership</h3>
                  <p>All content, features, functionality, software, code, designs, graphics, logos, and trademarks on the Platform are owned by HS Cricket and are protected by Indian and international copyright, trademark, patent, trade secret, and other intellectual property laws.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">7.2 Limited License</h3>
                  <p>We grant you a limited, non-exclusive, non-transferable, revocable license to access and use the Platform for personal, non-commercial purposes in accordance with these Terms.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">7.3 Restrictions</h3>
                  <p>You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any material from the Platform without our prior written consent.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">7.4 Third-Party Content</h3>
                  <p>Cricket match data, player statistics, and team information are sourced from official cricket boards and third-party data providers. All such content remains the property of its respective owners.</p>
                </div>
              </div>
            </div>

            {/* Section 8 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">8. Disclaimers and Warranties</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">8.1 "As Is" Basis</h3>
                  <p>THE PLATFORM IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">8.2 No Guarantee of Service</h3>
                  <p>We do not warrant that the Platform will be uninterrupted, timely, secure, or error-free. We do not warrant that the results obtained from using the Platform will be accurate or reliable.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">8.3 Data Accuracy</h3>
                  <p>While we strive to ensure the accuracy of match data, player statistics, and scoring information, we do not guarantee the accuracy, completeness, or timeliness of such information. We are not responsible for errors in third-party data sources.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">8.4 Technical Issues</h3>
                  <p>We are not responsible for any technical failures, internet connectivity issues, or device compatibility problems that may affect your ability to access or use the Platform.</p>
                </div>
              </div>
            </div>

            {/* Section 9 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">9. Limitation of Liability</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">9.1 No Liability for Damages</h3>
                  <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, HS CRICKET SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, REVENUE, DATA, OR GOODWILL ARISING FROM YOUR USE OF OR INABILITY TO USE THE PLATFORM.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">9.2 Maximum Liability</h3>
                  <p>Our total liability to you for all claims arising from or related to these Terms or your use of the Platform shall be zero, as the Platform is provided free of charge.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">9.3 Basis of the Bargain</h3>
                  <p>You acknowledge that these limitations of liability are a fundamental element of the agreement between you and HS Cricket, and that we would not provide the Platform to you without these limitations.</p>
                </div>
              </div>
            </div>

            {/* Section 10 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">10. Indemnification</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>You agree to indemnify, defend, and hold harmless HS Cricket, its officers, directors, employees, agents, and affiliates from and against any claims, liabilities, damages, losses, costs, or expenses (including reasonable attorneys' fees) arising from:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Your use or misuse of the Platform</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Your violation of these Terms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Your violation of any rights of another person or entity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Any breach of your representations and warranties</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 11 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Gavel className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">11. Dispute Resolution</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">11.1 Informal Resolution</h3>
                  <p>In the event of any dispute, claim, or controversy arising from these Terms or your use of the Platform, you agree to first contact us at support@hscricket.com to attempt to resolve the matter informally.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">11.2 Governing Law</h3>
                  <p>These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">11.3 Jurisdiction</h3>
                  <p>Any legal action or proceeding arising from these Terms shall be brought exclusively in the courts located in New Delhi, India, and you consent to the personal jurisdiction of such courts.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">11.4 Arbitration</h3>
                  <p>If informal resolution fails, any dispute shall be resolved through binding arbitration in accordance with the Arbitration and Conciliation Act, 1996. The arbitration shall be conducted in English in New Delhi, India.</p>
                </div>
              </div>
            </div>

            {/* Section 12 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <RefreshCw className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">12. Changes to Terms</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">12.1 Right to Modify</h3>
                  <p>We reserve the right to modify, amend, or update these Terms at any time at our sole discretion. Changes will be effective immediately upon posting to the Platform.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">12.2 Notification of Changes</h3>
                  <p>We will notify users of material changes to these Terms via email or through a prominent notice on the Platform. Your continued use of the Platform after such notification constitutes your acceptance of the modified Terms.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">12.3 Review Responsibility</h3>
                  <p>It is your responsibility to review these Terms periodically. If you do not agree to the modified Terms, you must stop using the Platform.</p>
                </div>
              </div>
            </div>

            {/* Section 13 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">13. General Provisions</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">13.1 Entire Agreement</h3>
                  <p>These Terms, together with our Privacy Policy, Fair Play Policy, and Responsible Gaming guidelines, constitute the entire agreement between you and HS Cricket regarding your use of the Platform.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">13.2 Severability</h3>
                  <p>If any provision of these Terms is found to be invalid, illegal, or unenforceable, the remaining provisions shall continue in full force and effect.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">13.3 Waiver</h3>
                  <p>No waiver of any term or condition of these Terms shall be deemed a further or continuing waiver of such term or any other term.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">13.4 Assignment</h3>
                  <p>You may not assign or transfer these Terms or your rights hereunder without our prior written consent. We may assign these Terms without restriction.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">13.5 Force Majeure</h3>
                  <p>We shall not be liable for any failure or delay in performance due to circumstances beyond our reasonable control, including acts of God, war, terrorism, riots, embargoes, acts of civil or military authorities, fire, floods, accidents, network infrastructure failures, strikes, or shortages of transportation facilities, fuel, energy, labor, or materials.</p>
                </div>
              </div>
            </div>

            {/* Section 14 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">14. Contact Information</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>For questions, concerns, or notices regarding these Terms and Conditions, please contact us:</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p><strong>Email:</strong> support@hscricket.com</p>
                  <p><strong>Address:</strong> Building Number: 44, Prithviraj Road, 19 Aurangzeb Road, Near Safdarjung Tomb, New Delhi, Delhi - 110011</p>
                </div>
              </div>
            </div>

            {/* Important Notice */}
            <div className="mt-8 bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">⚠️ Important Legal Notice</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>Acknowledgment:</strong> By clicking "I Agree" during registration or by using the Platform, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions in their entirety.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>Legal Capacity:</strong> You represent that you have the legal capacity to enter into this binding agreement and that you are not prohibited from using the Platform under any applicable laws.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>Compliance:</strong> You agree to comply with all applicable local, state, national, and international laws and regulations in connection with your use of the Platform.
              </p>
            </div>

            {/* Contact CTA */}
            <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-3">Questions About Our Terms?</h3>
              <p className="text-lg mb-6">
                Our legal team is here to help clarify any questions you may have about these Terms and Conditions.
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
