import { Link } from "wouter";
import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, XCircle, GraduationCap, Users, Shield, BookOpen } from "lucide-react";

export default function EducationalPlatform() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero
        title="Educational Fantasy Sports Platform"
        subtitle="Learn Cricket Strategy Through Interactive Gameplay"
      />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Introduction */}
        <section className="mb-16">
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl">
                <GraduationCap className="h-8 w-8 text-green-600" />
                What is an Educational Fantasy Sports Platform?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-lg">
              <p>
                <strong>HS Cricket</strong> is an <strong>Educational Fantasy Sports Platform</strong> - a completely free, interactive learning environment where cricket enthusiasts can develop strategic thinking skills, deepen their understanding of the game, and connect with fellow fans.
              </p>
              <p>
                Unlike traditional gaming platforms, we focus on <strong>education and skill development</strong> rather than financial transactions. Our platform is designed to help you become a better cricket analyst and strategic thinker through hands-on experience.
              </p>
              
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <AlertDescription className="text-green-900">
                  <strong>100% Free Educational Platform:</strong> No payments, no purchases, no financial risk. Just pure cricket strategy and learning.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </section>

        {/* Key Features */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-8 text-center">What Makes Us Educational?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <BookOpen className="h-8 w-8" />,
                title: "Learn Cricket Strategy",
                description: "Understand player roles, match conditions, team composition, and tactical decision-making through interactive gameplay."
              },
              {
                icon: <GraduationCap className="h-8 w-8" />,
                title: "Develop Analytical Skills",
                description: "Analyze player statistics, form, pitch conditions, and historical data to make informed strategic decisions."
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Community Learning",
                description: "Learn from other cricket enthusiasts, share strategies, and improve together in a supportive environment."
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Safe Environment",
                description: "100% free platform with no financial transactions, ensuring a safe and pressure-free learning experience."
              },
              {
                icon: <CheckCircle2 className="h-8 w-8" />,
                title: "Skill Development",
                description: "Build critical thinking, data analysis, and strategic planning skills applicable beyond cricket."
              },
              {
                icon: <BookOpen className="h-8 w-8" />,
                title: "Cricket Education",
                description: "Deepen your understanding of cricket rules, player roles, match formats, and game dynamics."
              }
            ].map((feature, index) => (
              <Card key={index} className="border-green-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="text-green-600">{feature.icon}</div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-8 text-center">How We're Different</h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-green-50">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">Feature</th>
                      <th className="px-6 py-4 text-center font-bold text-green-700">
                        HS Cricket<br/>(Educational Platform)
                      </th>
                      <th className="px-6 py-4 text-center font-bold text-gray-600">
                        Traditional Gaming<br/>Platforms
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="px-6 py-4 font-semibold">Cost to Play</td>
                      <td className="px-6 py-4 text-center">
                        <Badge className="bg-green-600">100% Free</Badge>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Badge variant="secondary">Paid Entry Fees</Badge>
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Primary Purpose</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                          <span>Education & Learning</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <XCircle className="h-5 w-5 text-gray-400" />
                          <span>Financial Transactions</span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-semibold">Recognition</td>
                      <td className="px-6 py-4 text-center">
                        <Badge className="bg-green-600">Rankings & Knowledge</Badge>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Badge variant="secondary">Monetary Rewards</Badge>
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Financial Risk</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                          <span>Zero Risk</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <XCircle className="h-5 w-5 text-gray-400" />
                          <span>Financial Risk</span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-semibold">Target Audience</td>
                      <td className="px-6 py-4 text-center">Cricket Learners & Enthusiasts</td>
                      <td className="px-6 py-4 text-center">Competitive Players</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 font-semibold">Focus</td>
                      <td className="px-6 py-4 text-center">Strategy & Skill Development</td>
                      <td className="px-6 py-4 text-center">Competition & Rankings</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Educational Benefits */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-8 text-center">Educational Benefits</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-700">For Cricket Fans</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <span>Deepen your understanding of cricket tactics and strategies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <span>Learn to analyze player performance and match conditions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <span>Understand team composition and balance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <span>Appreciate the complexity of cricket strategy</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-purple-200">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-700">For Skill Development</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-purple-600 mt-1 flex-shrink-0" />
                    <span>Develop critical thinking and decision-making skills</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-purple-600 mt-1 flex-shrink-0" />
                    <span>Improve data analysis and statistical reasoning</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-purple-600 mt-1 flex-shrink-0" />
                    <span>Practice strategic planning and resource management</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-purple-600 mt-1 flex-shrink-0" />
                    <span>Learn from community insights and collaborative learning</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-16">
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-3xl text-center">Why Choose HS Cricket?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-lg">
              <p>
                <strong>HS Cricket</strong> is designed for cricket enthusiasts who want to learn and improve their understanding of the game without any financial pressure or risk. We believe that fantasy sports should be accessible to everyone and serve as a tool for education and community building.
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="bg-white rounded-lg p-4 border border-green-200">
                  <h4 className="font-bold text-green-700 mb-2">✓ Completely Free</h4>
                  <p className="text-gray-700">No hidden costs, no premium features, no paywalls. Everyone has equal access.</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-green-200">
                  <h4 className="font-bold text-green-700 mb-2">✓ Educational Focus</h4>
                  <p className="text-gray-700">Learn cricket strategy, player analysis, and team management skills.</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-green-200">
                  <h4 className="font-bold text-green-700 mb-2">✓ Safe Environment</h4>
                  <p className="text-gray-700">No financial transactions means no risk, stress, or addiction concerns.</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-green-200">
                  <h4 className="font-bold text-green-700 mb-2">✓ Community Learning</h4>
                  <p className="text-gray-700">Connect with fellow cricket enthusiasts and learn together.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="text-center">
          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
            <CardContent className="py-12">
              <h2 className="text-4xl font-bold mb-4">Start Learning Today</h2>
              <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Join thousands of cricket enthusiasts who are improving their cricket knowledge and strategic thinking skills on HS Cricket.
              </p>
              <Link href="/register">
                <button className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-xl">
                  Get Started - It's Free!
                </button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>

      <PageFooter />
    </div>
  );
}
