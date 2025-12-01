import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";
import { Shield, Database, Eye, Lock, UserCheck, Cookie, Bell, Trash2, Download, Mail } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your personal information"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-xl mb-8">
              <p className="text-gray-700 font-medium">
                <strong>Last Updated:</strong> November 30, 2024
              </p>
              <p className="text-gray-600 mt-2">
                HS Cricket ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Platform.
              </p>
            </div>

            {/* Section 1 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Database className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">1. Information We Collect</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">1.1 Personal Information You Provide</h3>
                  <p className="mb-2">When you register for an account, we collect:</p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>Name:</strong> Your full name for account identification</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>Email Address:</strong> For account verification, communications, and password recovery</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>Date of Birth:</strong> To verify you meet the 18+ age requirement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>Location Information:</strong> State and city to enforce geographic restrictions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>Password:</strong> Encrypted and stored securely</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">1.2 Automatically Collected Information</h3>
                  <p className="mb-2">When you use our Platform, we automatically collect:</p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>Device Information:</strong> Device type, operating system, unique device identifiers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>IP Address:</strong> For security, fraud prevention, and geographic verification</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>Browser Information:</strong> Browser type, version, and language preferences</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>Usage Data:</strong> Pages visited, features used, time spent, click patterns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span><strong>Referral Information:</strong> How you found our Platform</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">1.3 Gameplay Information</h3>
                  <p className="mb-2">We collect information about your Platform activity:</p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Teams created and player selections</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Contest participation and performance history</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Leaderboard rankings and achievements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Match preferences and favorite teams</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">2. How We Use Your Information</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p className="font-semibold">We use the collected information for the following purposes:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🎮 Platform Operation</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Provide access to contests and features</li>
                      <li>• Calculate scores and maintain leaderboards</li>
                      <li>• Process team creation and modifications</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">✅ Verification & Compliance</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Verify age eligibility (18+)</li>
                      <li>• Enforce geographic restrictions</li>
                      <li>• Prevent fraud and ensure fair play</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">📧 Communication</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Send account notifications</li>
                      <li>• Provide challenge updates</li>
                      <li>• Share platform news and features</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">📊 Improvement & Analytics</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Analyze usage patterns</li>
                      <li>• Improve user experience</li>
                      <li>• Develop new features</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🔒 Security</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Detect and prevent security threats</li>
                      <li>• Investigate suspicious activity</li>
                      <li>• Protect against unauthorized access</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">⚖️ Legal Compliance</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Comply with legal obligations</li>
                      <li>• Respond to legal requests</li>
                      <li>• Enforce our Terms and Conditions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">3. Information Sharing and Disclosure</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg">
                  <p className="font-bold text-green-800">✓ We DO NOT sell your personal information to third parties.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">3.1 Service Providers</h3>
                  <p>We may share information with trusted third-party service providers who assist us in operating the Platform, including:</p>
                  <ul className="space-y-2 ml-4 mt-2">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Cloud hosting and infrastructure providers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Email service providers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Analytics and monitoring services</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Cricket data providers</span>
                    </li>
                  </ul>
                  <p className="mt-2 text-sm">These providers are contractually obligated to protect your information and use it only for specified purposes.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">3.2 Legal Requirements</h3>
                  <p>We may disclose your information when required by law or to:</p>
                  <ul className="space-y-2 ml-4 mt-2">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Comply with legal processes, court orders, or government requests</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Enforce our Terms and Conditions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Protect our rights, property, or safety</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span>Investigate fraud or security issues</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">3.3 Business Transfers</h3>
                  <p>In the event of a merger, acquisition, reorganization, or sale of assets, your information may be transferred to the acquiring entity. We will notify you of any such change.</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">3.4 Aggregated Data</h3>
                  <p>We may share aggregated, anonymized data that cannot identify you personally for research, marketing, or analytics purposes.</p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Lock className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">4. Data Security</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>We implement industry-standard security measures to protect your information from unauthorized access, disclosure, alteration, or destruction:</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🔐 Encryption</h4>
                    <p className="text-sm">All sensitive data is encrypted in transit (TLS/SSL) and at rest using industry-standard encryption algorithms.</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🏢 Secure Infrastructure</h4>
                    <p className="text-sm">Our servers are hosted in secure, certified data centers with physical and network security controls.</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">🔍 Regular Audits</h4>
                    <p className="text-sm">We conduct regular security audits and vulnerability assessments to identify and address potential risks.</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">👤 Access Controls</h4>
                    <p className="text-sm">Strict access controls ensure only authorized personnel can access user data on a need-to-know basis.</p>
                  </div>
                </div>
                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg mt-4">
                  <p className="text-sm"><strong>Important:</strong> While we implement robust security measures, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security.</p>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">5. Your Privacy Rights</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>You have the following rights regarding your personal information:</p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Eye className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Right to Access</h4>
                      <p className="text-sm">You can request a copy of all personal information we hold about you.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Download className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Right to Data Portability</h4>
                      <p className="text-sm">You can request your data in a structured, machine-readable format.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Right to Correction</h4>
                      <p className="text-sm">You can update or correct inaccurate personal information through your account settings.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Trash2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Right to Deletion</h4>
                      <p className="text-sm">You can request deletion of your account and associated data, subject to legal retention requirements.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Bell className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Right to Opt-Out</h4>
                      <p className="text-sm">You can opt-out of marketing communications at any time via email preferences or unsubscribe links.</p>
                    </div>
                  </div>
                </div>
                <p className="mt-4">To exercise these rights, contact us at privacy@hscricket.com. We will respond to your request within 30 days.</p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Cookie className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">6. Cookies and Tracking Technologies</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-bold text-lg mb-2">6.1 What Are Cookies?</h3>
                  <p>Cookies are small text files stored on your device that help us provide and improve our services. We use both session cookies (deleted when you close your browser) and persistent cookies (remain until deleted or expired).</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">6.2 Types of Cookies We Use</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <h4 className="font-bold mb-2">Essential Cookies</h4>
                      <p className="text-sm">Required for Platform functionality, authentication, and security.</p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <h4 className="font-bold mb-2">Performance Cookies</h4>
                      <p className="text-sm">Help us understand how users interact with the Platform to improve performance.</p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <h4 className="font-bold mb-2">Functional Cookies</h4>
                      <p className="text-sm">Remember your preferences and settings for a personalized experience.</p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <h4 className="font-bold mb-2">Analytics Cookies</h4>
                      <p className="text-sm">Collect aggregated data about Platform usage and traffic patterns.</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">6.3 Managing Cookies</h3>
                  <p>You can control cookie settings through your browser preferences. Note that disabling certain cookies may limit Platform functionality.</p>
                </div>
              </div>
            </div>

            {/* Section 7 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">7. Data Retention</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>We retain your personal information for as long as necessary to:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Provide our services and maintain your account</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Comply with legal, tax, and accounting obligations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Resolve disputes and enforce our agreements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Prevent fraud and ensure Platform security</span>
                  </li>
                </ul>
                <p className="mt-3">After account deletion, we may retain certain information in anonymized or aggregated form for analytics purposes.</p>
              </div>
            </div>

            {/* Section 8 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">8. Children's Privacy</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>HS Cricket is not intended for individuals under 18 years of age. We do not knowingly collect personal information from minors.</p>
                <p>If we discover that we have inadvertently collected information from a user under 18, we will promptly delete such information from our records.</p>
                <p>If you believe we have collected information from a minor, please contact us immediately at privacy@hscricket.com.</p>
              </div>
            </div>

            {/* Section 9 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Bell className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">9. Changes to This Privacy Policy</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors.</p>
                <p>We will notify you of material changes via email or through a prominent notice on the Platform. The "Last Updated" date at the top of this policy indicates when it was last revised.</p>
                <p>Your continued use of the Platform after changes become effective constitutes your acceptance of the updated Privacy Policy.</p>
              </div>
            </div>

            {/* Section 10 */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">10. Contact Us</h2>
              </div>
              <div className="space-y-3 text-gray-700">
                <p>If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p><strong>Privacy Email:</strong> privacy@hscricket.com</p>
                  <p><strong>General Support:</strong> support@hscricket.com</p>
                  <p className="mt-2"><strong>Mailing Address:</strong><br />
                  Building Number: 44, Prithviraj Road<br />
                  19, Aurangzeb Road, Near Safdarjung Tomb<br />
                  New Delhi, Delhi - 110011</p>
                </div>
                <p className="text-sm mt-3">We will respond to privacy inquiries within 30 days.</p>
              </div>
            </div>

            {/* Important Notice */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">🔒 Your Privacy Matters</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                At HS Cricket, we are committed to transparency and protecting your privacy. We will never sell your personal information to third parties, and we use your data solely to provide and improve our services.
              </p>
              <p className="text-gray-700 leading-relaxed">
                If you have any concerns about how your data is handled, please don't hesitate to reach out to our privacy team. We're here to help!
              </p>
            </div>

            {/* Contact CTA */}
            <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-3">Questions About Your Privacy?</h3>
              <p className="text-lg mb-6">
                Our privacy team is here to address your concerns and answer your questions.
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
