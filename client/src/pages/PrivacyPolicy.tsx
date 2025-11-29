import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your information"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <p className="text-gray-600 mb-8">Last Updated: November 30, 2024</p>

            <h2>1. Information We Collect</h2>
            <h3>Personal Information</h3>
            <p>When you register, we collect:</p>
            <ul>
              <li>Name and email address</li>
              <li>Date of birth (for age verification)</li>
              <li>Location (state/city for geographic restrictions)</li>
            </ul>

            <h3>Usage Information</h3>
            <p>We automatically collect:</p>
            <ul>
              <li>Device information and IP address</li>
              <li>Browser type and version</li>
              <li>Pages visited and features used</li>
              <li>Team creation and contest participation data</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Provide and improve our services</li>
              <li>Verify age and geographic eligibility</li>
              <li>Calculate scores and maintain leaderboards</li>
              <li>Send important updates and notifications</li>
              <li>Analyze platform usage and performance</li>
              <li>Prevent fraud and ensure fair play</li>
            </ul>

            <h2>3. Information Sharing</h2>
            <p>We do NOT sell your personal information. We may share data with:</p>
            <ul>
              <li><strong>Service Providers:</strong> Third parties who help us operate the platform</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In case of merger, acquisition, or asset sale</li>
            </ul>

            <h2>4. Data Security</h2>
            <p>We implement industry-standard security measures to protect your information, including:</p>
            <ul>
              <li>Encryption of sensitive data</li>
              <li>Secure server infrastructure</li>
              <li>Regular security audits</li>
              <li>Access controls and authentication</li>
            </ul>

            <h2>5. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your account</li>
              <li>Opt-out of marketing communications</li>
              <li>Export your data</li>
            </ul>

            <h2>6. Cookies and Tracking</h2>
            <p>We use cookies to enhance your experience, remember preferences, and analyze usage. You can control cookie settings through your browser.</p>

            <h2>7. Children's Privacy</h2>
            <p>HS Cricket is not intended for users under 18. We do not knowingly collect information from minors.</p>

            <h2>8. Changes to Privacy Policy</h2>
            <p>We may update this policy periodically. Continued use after changes constitutes acceptance of the updated policy.</p>

            <h2>9. Contact Us</h2>
            <p>For privacy-related questions or requests, contact us at privacy@hscricket.com</p>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
