import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";

export default function FairPlayPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Fair Play Policy"
        subtitle="Ensuring a level playing field for all users"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2>Our Commitment to Fair Play</h2>
            <p>At HS Cricket, we believe in creating a fair, transparent, and enjoyable experience for all users. Our Fair Play Policy ensures that everyone competes on equal terms.</p>

            <h2>1. Equal Opportunity</h2>
            <p>All users have access to the same features, information, and opportunities. There are:</p>
            <ul>
              <li>No premium tiers or paid advantages</li>
              <li>No hidden information or insider access</li>
              <li>No pay-to-win mechanics</li>
              <li>Equal credit budgets for team creation</li>
            </ul>

            <h2>2. Transparent Scoring</h2>
            <p>Our scoring system is:</p>
            <ul>
              <li>Based entirely on real match performance</li>
              <li>Publicly documented and accessible</li>
              <li>Applied consistently to all users</li>
              <li>Updated in real-time during matches</li>
            </ul>

            <h2>3. Prohibited Practices</h2>
            <p>The following actions violate our Fair Play Policy:</p>
            <ul>
              <li><strong>Multiple Accounts:</strong> Creating multiple accounts to gain advantages</li>
              <li><strong>Automation:</strong> Using bots or automated systems</li>
              <li><strong>Collusion:</strong> Coordinating with other users to manipulate results</li>
              <li><strong>Exploitation:</strong> Abusing bugs or system vulnerabilities</li>
              <li><strong>Account Sharing:</strong> Sharing login credentials with others</li>
            </ul>

            <h2>4. Detection and Enforcement</h2>
            <p>We actively monitor for fair play violations using:</p>
            <ul>
              <li>Automated detection systems</li>
              <li>User reports and community feedback</li>
              <li>Manual review of suspicious activity</li>
              <li>Pattern analysis and anomaly detection</li>
            </ul>

            <h2>5. Consequences of Violations</h2>
            <p>Violations may result in:</p>
            <ul>
              <li><strong>Warning:</strong> First-time minor violations</li>
              <li><strong>Temporary Suspension:</strong> Repeated or moderate violations</li>
              <li><strong>Permanent Ban:</strong> Serious or repeated violations</li>
              <li><strong>Leaderboard Removal:</strong> Disqualification from rankings</li>
            </ul>

            <h2>6. Appeals Process</h2>
            <p>If you believe an enforcement action was made in error:</p>
            <ul>
              <li>Contact our support team at fairplay@hscricket.com</li>
              <li>Provide relevant details and evidence</li>
              <li>We will review your case within 7 business days</li>
              <li>Decisions after review are final</li>
            </ul>

            <h2>7. Reporting Violations</h2>
            <p>Help us maintain fair play by reporting suspected violations:</p>
            <ul>
              <li>Use the in-platform report feature</li>
              <li>Email fairplay@hscricket.com with details</li>
              <li>All reports are confidential</li>
              <li>False reports may result in penalties</li>
            </ul>

            <h2>8. Continuous Improvement</h2>
            <p>We regularly update our fair play systems based on:</p>
            <ul>
              <li>User feedback and suggestions</li>
              <li>Emerging threats and vulnerabilities</li>
              <li>Industry best practices</li>
              <li>Community standards</li>
            </ul>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
