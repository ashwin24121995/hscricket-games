import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";

export default function ResponsibleGaming() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Responsible Gaming"
        subtitle="Play responsibly and maintain a healthy balance"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <h2>Our Commitment</h2>
            <p>While HS Cricket is a free-to-play platform with no real money involved, we believe in promoting responsible gaming habits and maintaining a healthy relationship with fantasy sports.</p>

            <h2>1. Age Restrictions</h2>
            <p>HS Cricket is strictly for users 18 years and above:</p>
            <ul>
              <li>Age verification is required during registration</li>
              <li>We actively monitor and remove underage accounts</li>
              <li>Parents/guardians should monitor children's internet usage</li>
            </ul>

            <h2>2. Time Management</h2>
            <p>Maintain a healthy balance:</p>
            <ul>
              <li>Set time limits for platform usage</li>
              <li>Take regular breaks during extended sessions</li>
              <li>Don't let fantasy cricket interfere with work, studies, or relationships</li>
              <li>Remember it's entertainment, not an obligation</li>
            </ul>

            <h2>3. Emotional Well-being</h2>
            <p>Keep gaming fun and stress-free:</p>
            <ul>
              <li>Don't let losses affect your mood or self-esteem</li>
              <li>Remember that outcomes involve luck and unpredictability</li>
              <li>Take breaks if you feel frustrated or stressed</li>
              <li>Celebrate successes but don't obsess over rankings</li>
            </ul>

            <h2>4. Geographic Restrictions</h2>
            <p>HS Cricket is not available in certain states:</p>
            <ul>
              <li>Andhra Pradesh</li>
              <li>Assam</li>
              <li>Nagaland</li>
              <li>Odisha</li>
              <li>Sikkim</li>
              <li>Telangana</li>
            </ul>
            <p>We enforce these restrictions to comply with local regulations.</p>

            <h2>5. Educational Purpose</h2>
            <p>Use HS Cricket as a learning tool:</p>
            <ul>
              <li>Develop strategic thinking and analytical skills</li>
              <li>Learn about cricket statistics and player performance</li>
              <li>Understand team composition and match dynamics</li>
              <li>Practice decision-making under constraints</li>
            </ul>

            <h2>6. Self-Assessment</h2>
            <p>Ask yourself these questions regularly:</p>
            <ul>
              <li>Am I spending too much time on fantasy cricket?</li>
              <li>Is it affecting my work, studies, or relationships?</li>
              <li>Do I feel anxious or stressed about my team's performance?</li>
              <li>Am I neglecting other hobbies or activities?</li>
            </ul>
            <p>If you answered "yes" to any of these, consider taking a break.</p>

            <h2>7. Account Controls</h2>
            <p>We provide tools to help you manage your usage:</p>
            <ul>
              <li><strong>Temporary Break:</strong> Pause your account for a set period</li>
              <li><strong>Self-Exclusion:</strong> Voluntarily exclude yourself from the platform</li>
              <li><strong>Account Deletion:</strong> Permanently delete your account and data</li>
            </ul>

            <h2>8. Support Resources</h2>
            <p>If you need help or support:</p>
            <ul>
              <li>Contact our support team at support@hscricket.com</li>
              <li>Reach out to mental health professionals if needed</li>
              <li>Talk to friends or family about your concerns</li>
            </ul>

            <h2>Remember</h2>
            <p className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
              HS Cricket is designed for entertainment and education. It should enhance your enjoyment of cricket, not become a source of stress or consume excessive time. Play responsibly and maintain a healthy balance in your life.
            </p>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
