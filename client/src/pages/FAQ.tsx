import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";

export default function FAQ() {
  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          q: "Is HS Cricket really free to play?",
          a: "Yes! HS Cricket is 100% free to play. There are no hidden charges, premium tiers, or pay-to-win mechanics. Everyone plays on equal footing."
        },
        {
          q: "Do I need to deposit money to play?",
          a: "No. HS Cricket does not involve any real money. You never need to deposit, pay, or spend money to play or win."
        },
        {
          q: "How do I create an account?",
          a: "Click the 'Register' button, provide your basic information, verify your age (18+), and you're ready to play!"
        }
      ]
    },
    {
      category: "Gameplay",
      questions: [
        {
          q: "How do I create a team?",
          a: "Select an upcoming match, choose 11 players within the 100 credits budget, assign a captain and vice-captain, and save your team."
        },
        {
          q: "Can I edit my team after creating it?",
          a: "Yes, you can edit your team until the match starts. Once the match begins, teams are locked."
        },
        {
          q: "How are points calculated?",
          a: "Points are awarded based on real match performance - runs, wickets, catches, etc. Check our 'How To Play' page for the complete scoring system."
        }
      ]
    },
    {
      category: "Contests & Prizes",
      questions: [
        {
          q: "What can I win?",
          a: "You earn glory, leaderboard rankings, and bragging rights! Since we're a free-to-play platform, we don't offer real money or physical prizes."
        },
        {
          q: "How do contests work?",
          a: "Join free contests with your team. Your team earns points based on player performance. The highest-scoring teams top the leaderboard!"
        }
      ]
    },
    {
      category: "Legal & Safety",
      questions: [
        {
          q: "Is HS Cricket legal?",
          a: "Yes! As a Social Casino Game offering no real money prizes, we operate legally across India (except restricted states)."
        },
        {
          q: "Why is it restricted in some states?",
          a: "We voluntarily restrict access in states with strict gaming regulations to ensure full compliance."
        },
        {
          q: "Is my data safe?",
          a: "Absolutely. We use industry-standard encryption and never share your personal information. See our Privacy Policy for details."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about HS Cricket"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqs.map((category, idx) => (
              <div key={idx}>
                <h2 className="text-3xl font-bold mb-6 text-green-600">{category.category}</h2>
                <div className="space-y-6">
                  {category.questions.map((faq, qIdx) => (
                    <div key={qIdx} className="bg-white rounded-xl p-6 shadow-lg">
                      <h3 className="text-xl font-bold mb-3">{faq.q}</h3>
                      <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
