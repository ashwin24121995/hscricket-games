import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Terms & Conditions"
        subtitle="Please read these terms carefully before using HS Cricket"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <p className="text-gray-600 mb-8">Last Updated: November 30, 2024</p>

            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using HS Cricket, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our platform.</p>

            <h2>2. Eligibility</h2>
            <p>You must be at least 18 years of age to use HS Cricket. By using our platform, you represent and warrant that you meet this age requirement.</p>
            <p>HS Cricket is not available in the following states: Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, and Telangana.</p>

            <h2>3. Nature of Service</h2>
            <p>HS Cricket is a <strong>Social Casino Game</strong> - a free-to-play fantasy cricket platform that:</p>
            <ul>
              <li>Does NOT involve real money gaming</li>
              <li>Does NOT offer prizes of real-world monetary value</li>
              <li>Is provided purely for entertainment and educational purposes</li>
              <li>Simulates fantasy sports gameplay without financial stakes</li>
            </ul>

            <h2>4. User Accounts</h2>
            <p>You are responsible for maintaining the confidentiality of your account credentials. You agree to:</p>
            <ul>
              <li>Provide accurate and complete registration information</li>
              <li>Keep your password secure and confidential</li>
              <li>Notify us immediately of any unauthorized account access</li>
              <li>Accept responsibility for all activities under your account</li>
            </ul>

            <h2>5. Prohibited Conduct</h2>
            <p>You agree NOT to:</p>
            <ul>
              <li>Use automated systems (bots) to access the platform</li>
              <li>Attempt to manipulate or exploit the scoring system</li>
              <li>Create multiple accounts to gain unfair advantages</li>
              <li>Harass, abuse, or harm other users</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>

            <h2>6. Intellectual Property</h2>
            <p>All content, features, and functionality of HS Cricket are owned by us and protected by copyright, trademark, and other intellectual property laws.</p>

            <h2>7. Disclaimer of Warranties</h2>
            <p>HS Cricket is provided "as is" without warranties of any kind. We do not guarantee uninterrupted or error-free service.</p>

            <h2>8. Limitation of Liability</h2>
            <p>We shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of HS Cricket.</p>

            <h2>9. Changes to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the modified terms.</p>

            <h2>10. Contact Information</h2>
            <p>For questions about these Terms and Conditions, please contact us at support@hscricket.com</p>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
