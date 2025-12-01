import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";
import { HelpCircle, Play, Trophy, Shield } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      category: "Getting Started",
      icon: Play,
      color: "from-green-500 to-green-600",
      questions: [
        {
          q: "Is HS Cricket really free to play?",
          a: "Yes! HS Cricket is 100% free to play. There are no hidden charges, premium tiers, or paid advantages. Everyone plays on equal footing."
        },
        {
          q: "Do I need to deposit money to play?",
          a: "No. HS Cricket does not involve any real money. You never need to deposit, pay, or spend money to play."
        },
        {
          q: "How do I create an account?",
          a: "Click the 'Register' button, provide your basic information, verify your age (18+), and you're ready to play!"
        },
        {
          q: "Who can play HS Cricket?",
          a: "Anyone 18 years or older can play, except residents of restricted states (Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, Telangana)."
        }
      ]
    },
    {
      category: "Gameplay",
      icon: HelpCircle,
      color: "from-blue-500 to-blue-600",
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
        },
        {
          q: "Can I create multiple teams for the same match?",
          a: "Yes! You can create multiple teams with different player combinations and strategies to maximize your chances of success."
        },
        {
          q: "What happens if a player doesn't play?",
          a: "If a selected player doesn't participate in the match, they will score 0 points. Always check team lineups before the match starts."
        }
      ]
    },
    {
      category: "Challenges & Recognition",
      icon: Trophy,
      color: "from-yellow-500 to-yellow-600",
      questions: [
        {
          q: "What can I achieve?",
          a: "You can earn leaderboard rankings, improve your cricket knowledge, and compete with other enthusiasts! Since we're a free educational platform, we focus on learning and skill development."
        },
        {
          q: "How do challenges work?",
          a: "Join free challenges with your team. Your team earns points based on player performance. The highest-scoring teams top the leaderboard!"
        },
        {
          q: "How many challenges can I join?",
          a: "You can join as many free challenges as you like with your teams. There are no limits on participation."
        },
        {
          q: "When are challenge results announced?",
          a: "Results are updated in real-time as the match progresses. Final standings are confirmed shortly after the match ends."
        }
      ]
    },
    {
      category: "Legal & Safety",
      icon: Shield,
      color: "from-purple-500 to-purple-600",
      questions: [
        {
          q: "Is HS Cricket legal?",
          a: "Yes! As a free educational platform with no monetary transactions, we operate legally across India (except restricted states)."
        },
        {
          q: "Why is it restricted in some states?",
          a: "We voluntarily restrict access in states with strict gaming regulations (Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, Telangana) to ensure full compliance with local laws."
        },
        {
          q: "Is my data safe?",
          a: "Absolutely. We use industry-standard encryption and never share your personal information. See our Privacy Policy for details."
        },
        {
          q: "What makes this platform educational?",
          a: "Our platform helps you learn cricket strategy, team management, and player analysis through hands-on experience. It's designed for entertainment and skill development."
        },
        {
          q: "How do you ensure fair play?",
          a: "We use verified data from official cricket sources, automated scoring systems, and strict anti-cheating measures. See our Fair Play Policy for more details."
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

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-12">
            {faqs.map((category, idx) => {
              const IconComponent = category.icon;
              return (
                <div key={idx} className="scroll-mt-20">
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center shadow-lg`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">{category.category}</h2>
                  </div>
                  <div className="space-y-4">
                    {category.questions.map((faq, qIdx) => (
                      <div key={qIdx} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                        <h3 className="text-lg font-bold mb-3 text-gray-900 flex items-start gap-2">
                          <span className="text-green-600 mt-1">Q:</span>
                          <span>{faq.q}</span>
                        </h3>
                        <p className="text-gray-700 leading-relaxed ml-7">
                          <span className="font-semibold text-green-600">A:</span> {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Still have questions? */}
      <section className="py-12 bg-gradient-to-r from-green-500 to-green-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto text-white">
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-xl mb-6">
              Can't find what you're looking for? Our support team is here to help!
            </p>
            <a 
              href="/contact" 
              className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Contact Us →
            </a>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
