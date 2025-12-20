import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import SEO, { getOrganizationSchema, getWebsiteSchema, getGameSchema } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Trophy, Users, Calendar, Shield, AlertTriangle, Clock, MapPin } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // Fetch live cricket matches from Cricket Data API with auto-refresh every 30 seconds
  const { data: currentMatches, isLoading: currentLoading, error: currentError } = trpc.cricket.getCurrentMatches.useQuery(undefined, {
    refetchInterval: 30000, // Refresh every 30 seconds for live scores
    refetchOnWindowFocus: true, // Refresh when user returns to tab
    refetchIntervalInBackground: true, // Keep refreshing even when tab is in background
    retry: 1, // Only retry once to avoid hitting rate limits
  });
  

  const { data: upcomingMatches, isLoading: upcomingLoading, error: upcomingError } = trpc.cricket.getUpcomingMatches.useQuery(undefined, {
    refetchInterval: 300000, // Refresh every 5 minutes (upcoming matches don't change as often)
    refetchOnWindowFocus: true,
    retry: 1, // Only retry once to avoid hitting rate limits
  });

  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      window.location.reload();
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <SEO
        title="Home"
        description="HS Cricket - India's biggest fantasy cricket platform. Create your dream team, join challenges, and play with thousands of cricket fans. Free educational platform for cricket strategy and team management."
        keywords="fantasy cricket, cricket game, online cricket, fantasy sports, cricket challenge, free cricket game, educational cricket platform, cricket strategy, cricket fantasy league"
        canonicalUrl="https://hscricket.com"
        structuredData={[
          getOrganizationSchema(),
          getWebsiteSchema(),
          getGameSchema()
        ]}
      />
      {/* Hero Section with Header */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 relative overflow-hidden">
        {/* Logo and Buttons - Top of Hero */}
        <div className="absolute top-0 left-0 right-0 z-20">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <img src="/logo-hero.png" alt="HS Cricket" className="h-16 sm:h-20 md:h-24 lg:h-29" />
              </div>
              <nav className="flex items-center space-x-2 sm:space-x-4">
                <Button variant="outline" size="sm" className="border-white/30 text-white hover:bg-white/10 text-xs sm:text-sm px-2 sm:px-4" onClick={() => setLocation("/matches")}>
                  🏏 Matches
                </Button>
                {isAuthenticated ? (
                  <>
                    <span className="text-xs sm:text-sm text-white/80 hidden md:inline">Welcome, {user?.username}!</span>
                    <Button variant="outline" size="sm" className="border-white/30 text-white hover:bg-white/10 text-xs sm:text-sm px-2 sm:px-4" onClick={() => setLocation("/dashboard")}>
                      Dashboard
                    </Button>
                    <Button variant="outline" size="sm" className="border-white/30 text-white hover:bg-white/10 text-xs sm:text-sm px-2 sm:px-4" onClick={handleLogout}>
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" size="sm" className="border-white/30 text-white hover:bg-white/10 text-xs sm:text-sm px-2 sm:px-4" onClick={() => setLocation("/login")}>
                      Login
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-xs sm:text-sm px-2 sm:px-4" onClick={() => setLocation("/register")}>
                      Register
                    </Button>
                  </>
                )}
              </nav>
            </div>
          </div>
        </div>
        
        {/* Cricket Stadium Background */}
        <div className="absolute inset-0">
          <img src="/hero/cricket-stadium-bg.jpg" alt="Cricket Stadium" className="w-full h-full object-cover opacity-20" />
        </div>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900/90"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Mobile: Show captains in grid */}
          <div className="lg:hidden mb-8">
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-yellow-500/50">
                <img src="/avatars/pat-cummins-avatar.png" alt="Pat Cummins" className="w-full aspect-square object-cover rounded-lg mb-1" />
                <p className="text-center text-xs font-semibold">Pat Cummins</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-blue-500">
                <img src="/avatars/rohit-sharma-avatar.png" alt="Rohit Sharma" className="w-full aspect-square object-cover rounded-lg mb-1" />
                <p className="text-center text-xs font-semibold">Rohit Sharma</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-red-500/50">
                <img src="/avatars/ben-stokes-avatar.png" alt="Ben Stokes" className="w-full aspect-square object-cover rounded-lg mb-1" />
                <p className="text-center text-xs font-semibold">Ben Stokes</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-green-500/50">
                <img src="/avatars/babar-azam-avatar.png" alt="Babar Azam" className="w-full aspect-square object-cover rounded-lg mb-1" />
                <p className="text-center text-xs font-semibold">Babar Azam</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-gray-500">
                <img src="/avatars/kane-williamson-avatar.png" alt="Kane Williamson" className="w-full aspect-square object-cover rounded-lg mb-1" />
                <p className="text-center text-xs font-semibold">Kane Williamson</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-emerald-500/50">
                <img src="/avatars/temba-bavuma-avatar.png" alt="Temba Bavuma" className="w-full aspect-square object-cover rounded-lg mb-1" />
                <p className="text-center text-xs font-semibold">Temba Bavuma</p>
              </div>
            </div>
          </div>

          {/* Desktop: Captains in corners with centered content */}
          <div className="relative min-h-[500px]">
            {/* Left Captains - Bottom-left */}
            <div className="hidden lg:block absolute left-0 bottom-0 w-96">
              <img src="/hero-players-left.png" alt="Australia, India, England Cricket Players" className="w-full h-auto object-contain" />
            </div>

            {/* Right Captains - Bottom-right */}
            <div className="hidden lg:block absolute right-0 bottom-0 w-96">
              <img src="/hero-players-right.png" alt="Pakistan, New Zealand, South Africa Cricket Players" className="w-full h-auto object-contain" />
            </div>

            {/* Center Content */}
            <div className="text-center max-w-3xl mx-auto px-4 py-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent leading-tight">
                Play Fantasy Cricket
              </h2>
              <p className="text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl mb-8 text-gray-200 font-medium">
                Create Your Dream Team Today - Join Challenges - Play & Learn
              </p>
              {!isAuthenticated && (
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/50 text-lg px-8 py-6 mb-6" onClick={() => setLocation("/register")}>
                  Get Started - It's Free!
                </Button>
              )}
              <p className="text-sm text-gray-400 mt-6">
                For entertainment and educational purposes only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling Ticker - Compliance Information */}
      <div className="bg-black border-y border-gray-800 py-4 overflow-hidden relative">
        <div className="flex gap-8 animate-scroll whitespace-nowrap">
          {/* First copy */}
          <span className="text-yellow-400 font-medium text-sm">
            🔞 This game is only intended for users over 18 years of age
          </span>
          <span className="text-gray-600">•</span>
          <span className="text-green-400 font-medium text-sm">
            ✅ 100% Free Educational Platform - Learn Cricket Strategy
          </span>
          <span className="text-gray-600">•</span>
          <span className="text-blue-400 font-medium text-sm">
            🎮 This game is for entertainment and educational purposes only
          </span>

          <span className="text-gray-600">•</span>
          <span className="text-purple-400 font-medium text-sm">
            🎓 Educational Fantasy Sports - Master Cricket Team Management
          </span>
          <span className="text-gray-600">•</span>
          {/* Second copy for seamless loop */}
          <span className="text-yellow-400 font-medium text-sm">
            🔞 This game is only intended for users over 18 years of age
          </span>
          <span className="text-gray-600">•</span>
          <span className="text-green-400 font-medium text-sm">
            ✅ 100% Free Educational Platform - Learn Cricket Strategy
          </span>
          <span className="text-gray-600">•</span>
          <span className="text-blue-400 font-medium text-sm">
            🎮 This game is for entertainment and educational purposes only
          </span>

          <span className="text-gray-600">•</span>
          <span className="text-purple-400 font-medium text-sm">
            🎓 Educational Fantasy Sports - Master Cricket Team Management
          </span>
        </div>
      </div>

      {/* Educational Platform Explanation Section */}
      <section className="bg-gradient-to-br from-green-50 via-white to-blue-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  📚 Educational Platform
                </div>
                <h3 className="text-4xl font-bold mb-6 text-gray-800">
                  What Makes Us Educational?
                </h3>
                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    <strong className="text-gray-800">HS Cricket</strong> is a <strong className="text-purple-600">free educational platform</strong> designed to help cricket enthusiasts learn strategy, team management, and improve their understanding of the game.
                  </p>
                  
                  <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-500">
                    <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                      <Shield className="mr-2 h-5 w-5 text-green-600" />
                      Key Features:
                    </h4>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2 font-bold">✓</span>
                        <span><strong>100% Free to Play:</strong> Completely free educational platform</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2 font-bold">✓</span>
                        <span><strong>Learn Cricket Strategy:</strong> Improve your cricket knowledge and skills</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2 font-bold">✓</span>
                        <span><strong>Educational Purpose:</strong> Learn cricket strategy and team management</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2 font-bold">✓</span>
                        <span><strong>Entertainment Only:</strong> Simulates fantasy sports for fun</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-yellow-600 mr-2 font-bold">⚠</span>
                        <span><strong>Age Restricted:</strong> Only for users 18 years and above</span>
                      </li>
                    </ul>
                  </div>

                  <Alert className="bg-blue-50 border-blue-200">
                    <AlertTriangle className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <strong>Educational Platform:</strong> HS Cricket is an educational fantasy sports platform designed to help cricket fans learn team management, player analysis, and strategic thinking in a fun, interactive way.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
              
              {/* Image */}
              <div>
                <img 
                  src="/educational-platform.png" 
                  alt="Educational Platform Concept" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section - LEFT: Image, RIGHT: Text */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <img 
                  src="/about-us.png" 
                  alt="About HS Cricket" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              
              {/* Content */}
              <div className="order-1 lg:order-2">
                <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  📖 About Us
                </div>
                <h3 className="text-4xl font-bold mb-6 text-gray-800">
                  About HS Fantasy Cricket
                </h3>
                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    <strong className="text-gray-800">HS Cricket</strong> is India's premier free-to-play fantasy cricket platform, built by passionate cricket enthusiasts for cricket lovers. We believe that fantasy sports should be accessible to everyone, regardless of financial means.
                  </p>
                  <p>
                    Our mission is to create a safe, educational, and entertaining environment where cricket fans can test their strategic skills, learn about the game, and play with fellow enthusiasts in a completely free platform.
                  </p>
                  <div className="bg-green-50 rounded-xl p-6 border-l-4 border-green-500">
                    <h4 className="font-bold text-gray-800 mb-3">Our Vision:</h4>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">💡</span>
                        <span><strong>Innovation:</strong> Pioneering free-to-play fantasy cricket in India</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">❤️</span>
                        <span><strong>Passion:</strong> Celebrating the love of cricket through strategic gameplay</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">👥</span>
                        <span><strong>Community:</strong> Building a vibrant community of cricket strategists</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">🏆</span>
                        <span><strong>Excellence:</strong> Delivering the best fantasy cricket experience</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Section - LEFT: Text, RIGHT: Image */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  ⚖️ Compliance
                </div>
                <h3 className="text-4xl font-bold mb-6 text-gray-800">
                  Legal Compliance & Regulations
                </h3>
                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    <strong className="text-gray-800">HS Cricket</strong> operates in full compliance with Indian laws and regulations governing online gaming platforms. We are committed to maintaining the highest standards of legal and ethical conduct.
                  </p>
                  
                  <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-blue-500">
                    <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                      <Shield className="mr-2 h-5 w-5 text-blue-600" />
                      Compliance Framework:
                    </h4>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2 font-bold">⚖️</span>
                        <span><strong>Legal Framework:</strong> Adheres to all applicable Indian gaming laws</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2 font-bold">📜</span>
                        <span><strong>Regulations:</strong> Compliant with state and central government guidelines</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-yellow-600 mr-2 font-bold">🔞</span>
                        <span><strong>Age Verification:</strong> Strict 18+ age restriction enforcement</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-orange-600 mr-2 font-bold">🗺️</span>
                        <span><strong>Geographic Restrictions:</strong> Not available in 6 restricted states</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2 font-bold">⚖️</span>
                        <span><strong>Fair Play:</strong> Transparent rules and equal opportunity for all users</span>
                      </li>
                    </ul>
                  </div>

                  <p className="text-sm text-gray-500 italic">
                    Restricted States: Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, Telangana
                  </p>
                </div>
              </div>
              
              {/* Image */}
              <div>
                <img 
                  src="/compliance.png" 
                  alt="Legal Compliance" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How To Play Section - LEFT: Image, RIGHT: Text */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <img 
                  src="/how-to-play.png" 
                  alt="How To Play Fantasy Cricket" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              
              {/* Content */}
              <div className="order-1 lg:order-2">
                <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  🎮 How To Play
                </div>
                <h3 className="text-4xl font-bold mb-6 text-gray-800">
                  How To Play HS Fantasy Cricket
                </h3>
                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    Getting started with <strong className="text-gray-800">HS Cricket</strong> is simple and fun! Follow these easy steps to create your dream team and start competing.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500">
                      <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                        <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">1</span>
                        Select a Match
                      </h4>
                      <p className="text-base ml-11">Choose from upcoming cricket matches across all formats (T20, ODI, Test)</p>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500">
                      <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                        <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">2</span>
                        Build Your Team
                      </h4>
                      <p className="text-base ml-11">Select 11 players within 100 credits budget. Choose wisely - balance is key!</p>
                    </div>

                    <div className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-500">
                      <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                        <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">3</span>
                        Choose Captain & Vice-Captain
                      </h4>
                      <p className="text-base ml-11">Captain earns 2x points, Vice-Captain earns 1.5x points</p>
                    </div>

                    <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500">
                      <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                        <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 text-sm">4</span>
                        Join Challenges & Play
                      </h4>
                      <p className="text-base ml-11">Join free challenges and play with other cricket enthusiasts on the rankings!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fair Play Policy Section - LEFT: Text, RIGHT: Image */}
      <section className="bg-gradient-to-br from-green-50 via-white to-blue-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  🤝 Fair Play
                </div>
                <h3 className="text-4xl font-bold mb-6 text-gray-800">
                  Fair Play Policy
                </h3>
                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    At <strong className="text-gray-800">HS Cricket</strong>, fair play is at the heart of everything we do. We are committed to providing a level playing field where every user has an equal opportunity to succeed based on skill and strategy.
                  </p>
                  
                  <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-500">
                    <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                      <Shield className="mr-2 h-5 w-5 text-green-600" />
                      Our Commitments:
                    </h4>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2 font-bold">✓</span>
                        <span><strong>Verified Fair Play:</strong> All challenges are monitored for integrity</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2 font-bold">👁️</span>
                        <span><strong>Transparency:</strong> Clear rules and scoring systems for all users</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-purple-600 mr-2 font-bold">🔒</span>
                        <span><strong>Security:</strong> Advanced fraud detection and prevention systems</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-orange-600 mr-2 font-bold">⚖️</span>
                        <span><strong>Equality:</strong> Same rules and opportunities for all participants</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-red-600 mr-2 font-bold">🚫</span>
                        <span><strong>Zero Tolerance:</strong> Strict action against cheating and unfair practices</span>
                      </li>
                    </ul>
                  </div>

                  <Alert className="bg-green-50 border-green-200">
                    <AlertDescription className="text-green-800">
                      <strong>Report Violations:</strong> If you notice any unfair practices, please contact our support team immediately. We take all reports seriously.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
              
              {/* Image */}
              <div>
                <img 
                  src="/fair-play.png" 
                  alt="Fair Play Policy" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Compliance Section - LEFT: Image, RIGHT: Text */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <img 
                  src="/legal-compliance.png" 
                  alt="Legal Framework" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              
              {/* Content */}
              <div className="order-1 lg:order-2">
                <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  🛡️ Legal Framework
                </div>
                <h3 className="text-4xl font-bold mb-6 text-gray-800">
                  Legal Compliance Framework
                </h3>
                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    <strong className="text-gray-800">HS Cricket</strong> operates under a comprehensive legal framework designed to protect users and ensure compliance with all applicable laws and regulations.
                  </p>
                  
                  <div className="bg-blue-50 rounded-xl p-6 shadow-md border-l-4 border-blue-500">
                    <h4 className="font-bold text-gray-800 mb-3">Legal Documentation:</h4>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2 font-bold">🏛️</span>
                        <span><strong>Regulatory Compliance:</strong> Adheres to Indian gaming regulations</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2 font-bold">📜</span>
                        <span><strong>Terms & Conditions:</strong> Clear user agreements and policies</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-purple-600 mr-2 font-bold">🔒</span>
                        <span><strong>Privacy Policy:</strong> GDPR-compliant data protection</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-orange-600 mr-2 font-bold">💼</span>
                        <span><strong>Legal Entity:</strong> Registered business with proper licensing</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-red-600 mr-2 font-bold">⚖️</span>
                        <span><strong>Dispute Resolution:</strong> Fair and transparent complaint handling</span>
                      </li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <a href="/terms" className="text-blue-600 hover:text-blue-800 font-medium text-sm">→ Terms & Conditions</a>
                    <a href="/privacy" className="text-blue-600 hover:text-blue-800 font-medium text-sm">→ Privacy Policy</a>
                    <a href="/fair-play" className="text-blue-600 hover:text-blue-800 font-medium text-sm">→ Fair Play Policy</a>
                    <a href="/responsible-gaming" className="text-blue-600 hover:text-blue-800 font-medium text-sm">→ Responsible Gaming</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USP Section - LEFT: Text, RIGHT: Image */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <div className="inline-block bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  ⭐ Unique Selling Points
                </div>
                <h3 className="text-4xl font-bold mb-6 text-gray-800">
                  Why HS Cricket Stands Out
                </h3>
                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    <strong className="text-gray-800">HS Cricket</strong> is not just another fantasy cricket platform. We offer unique features and benefits that set us apart from the competition.
                  </p>
                  
                  <div className="space-y-3">
                    <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-green-500">
                      <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                        <span className="text-2xl mr-3">💯</span>
                        100% Free Forever
                      </h4>
                      <p className="text-base ml-11">No hidden charges, no premium tiers. Everyone plays for free, always.</p>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-blue-500">
                      <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                        <span className="text-2xl mr-3">🎓</span>
                        Learn & Play
                      </h4>
                      <p className="text-base ml-11">Educational platform designed to improve your cricket knowledge, player analysis, and strategic thinking.</p>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-purple-500">
                      <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                        <span className="text-2xl mr-3">🛡️</span>
                        Safe Community
                      </h4>
                      <p className="text-base ml-11">100% free educational platform. Play in a safe, friendly environment.</p>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-orange-500">
                      <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                        <span className="text-2xl mr-3">📱</span>
                        Accessible Anywhere
                      </h4>
                      <p className="text-base ml-11">Play on any device - mobile, tablet, or desktop. Responsive design for seamless experience.</p>
                    </div>

                    <div className="bg-white rounded-xl p-4 shadow-md border-l-4 border-red-500">
                      <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                        <span className="text-2xl mr-3">⭐</span>
                        Quality Experience
                      </h4>
                      <p className="text-base ml-11">Professional platform with real-time updates, detailed analytics, and smooth gameplay.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Image */}
              <div>
                <img 
                  src="/usp.png" 
                  alt="Unique Selling Points" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose HS Cricket Section - LEFT: Image, RIGHT: Text */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <img 
                  src="/why-choose.png" 
                  alt="Why Choose HS Cricket" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              
              {/* Content */}
              <div className="order-1 lg:order-2">
                <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  🏆 Why Choose Us
                </div>
                <h3 className="text-4xl font-bold mb-6 text-gray-800">
                  Why Choose HS Cricket?
                </h3>
                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    Join thousands of cricket enthusiasts who have chosen <strong className="text-gray-800">HS Cricket</strong> as their preferred fantasy cricket platform. Here's why:
                  </p>
                  
                  <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 shadow-md">
                    <ul className="space-y-3 text-base">
                      <li className="flex items-start">
                        <span className="text-2xl mr-3">🏆</span>
                        <div>
                          <strong className="text-gray-800">Achieve Rankings:</strong>
                          <p className="text-gray-600">Play for top positions on rankings and show your cricket knowledge</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-2xl mr-3">🧠</span>
                        <div>
                          <strong className="text-gray-800">Strategic Thinking:</strong>
                          <p className="text-gray-600">Develop analytical skills and cricket knowledge through gameplay</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-2xl mr-3">👥</span>
                        <div>
                          <strong className="text-gray-800">Vibrant Community:</strong>
                          <p className="text-gray-600">Connect with fellow cricket fans and share your passion</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-2xl mr-3">📈</span>
                        <div>
                          <strong className="text-gray-800">Skill Improvement:</strong>
                          <p className="text-gray-600">Track your progress and improve your fantasy cricket skills over time</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-2xl mr-3">❤️</span>
                        <div>
                          <strong className="text-gray-800">Passion for Cricket:</strong>
                          <p className="text-gray-600">Experience cricket in a whole new way - strategic, engaging, and fun</p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-2xl mr-3">🎖️</span>
                        <div>
                          <strong className="text-gray-800">Achievements:</strong>
                          <p className="text-gray-600">Unlock badges and achievements as you master the game</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {!isAuthenticated && (
                    <div className="mt-6">
                      <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white w-full" onClick={() => setLocation("/register")}>
                        Join HS Cricket Today - It's Free!
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features Section - LEFT: Text, RIGHT: Image */}
      <section className="bg-gradient-to-br from-green-50 via-white to-blue-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  ⚡ Platform Features
                </div>
                <h3 className="text-4xl font-bold mb-6 text-gray-800">
                  Powerful Features for Better Gameplay
                </h3>
                <div className="space-y-4 text-gray-600 text-lg">
                  <p>
                    <strong className="text-gray-800">HS Cricket</strong> is packed with features designed to enhance your fantasy cricket experience and help you make better strategic decisions.
                  </p>
                  
                  <div className="grid grid-cols-1 gap-3">
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                      <h4 className="font-bold text-gray-800 mb-1 flex items-center">
                        <span className="text-blue-600 mr-2">⏱️</span>
                        Real-Time Updates
                      </h4>
                      <p className="text-sm text-gray-600">Live match scores and player performance updates</p>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                      <h4 className="font-bold text-gray-800 mb-1 flex items-center">
                        <span className="text-green-600 mr-2">📊</span>
                        Analytics Dashboard
                      </h4>
                      <p className="text-sm text-gray-600">Detailed statistics and performance insights</p>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                      <h4 className="font-bold text-gray-800 mb-1 flex items-center">
                        <span className="text-purple-600 mr-2">👤</span>
                        Player Statistics
                      </h4>
                      <p className="text-sm text-gray-600">Comprehensive player data and recent form</p>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                      <h4 className="font-bold text-gray-800 mb-1 flex items-center">
                        <span className="text-orange-600 mr-2">🎯</span>
                        Challenge Variety
                      </h4>
                      <p className="text-sm text-gray-600">Multiple challenge types for different skill levels</p>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                      <h4 className="font-bold text-gray-800 mb-1 flex items-center">
                        <span className="text-red-600 mr-2">🏅</span>
                        Leaderboard Rankings
                      </h4>
                      <p className="text-sm text-gray-600">Track your position and compete with others</p>
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                      <h4 className="font-bold text-gray-800 mb-1 flex items-center">
                        <span className="text-indigo-600 mr-2">⚙️</span>
                        Team Management Tools
                      </h4>
                      <p className="text-sm text-gray-600">Easy team creation and editing interface</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Image */}
              <div>
                <img 
                  src="/features.png" 
                  alt="Platform Features" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Matches Section */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              🔴 Live Matches
            </h2>
            <p className="text-lg text-gray-600">Real-time cricket action • Updates every 30 seconds</p>
          </div>

          {currentError ? (
            <Alert className="border-yellow-200 bg-yellow-50 max-w-2xl mx-auto">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                Unable to load live matches. The Cricket Data API may be temporarily unavailable. Will retry automatically.
              </AlertDescription>
            </Alert>
          ) : currentLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-12 w-12 animate-spin text-red-600" />
            </div>
          ) : currentMatches && currentMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentMatches.filter(m => m.matchStarted && !m.matchEnded).map((match) => (
                <Card 
                  key={match.id} 
                  className="overflow-hidden border-2 border-red-300 hover:border-red-500 hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="relative h-32 bg-gradient-to-br from-red-600 to-red-800 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-red-500 text-white font-bold animate-pulse">
                        🔴 LIVE
                      </Badge>
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-black/50 text-white">
                        {match.matchType.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h4 className="text-white font-bold text-lg truncate">{match.name}</h4>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-center text-sm text-gray-600 mb-4">
                      <MapPin className="h-4 w-4 mr-1 text-red-600" />
                      <span className="truncate">{match.venue}</span>
                    </div>

                    <div className="space-y-3 mb-4">
                      {match.teamInfo.map((team, idx) => {
                        const teamScore = match.score?.find(s => 
                          s.inning.toLowerCase().includes(team.name.toLowerCase())
                        );
                        
                        return (
                          <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                            <div className="flex items-center gap-3">
                              {team.img && (
                                <img 
                                  src={team.img} 
                                  alt={team.shortname}
                                  className="w-8 h-8 rounded-full object-cover"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                  }}
                                />
                              )}
                              <span className="font-semibold text-gray-800">
                                {team.shortname || team.name}
                              </span>
                            </div>
                            {teamScore && (
                              <span className="text-sm font-bold text-red-600">
                                {teamScore.r}/{teamScore.w} ({teamScore.o})
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {match.status && (
                      <div className="text-center text-sm text-gray-600 pt-3 border-t border-gray-200">
                        {match.status}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-2 border-red-200 max-w-2xl mx-auto">
              <CardContent className="py-12 text-center">
                <Trophy className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-500 text-xl">No live matches at the moment.</p>
                <p className="text-gray-400 mt-2">Check upcoming matches below!</p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Upcoming Matches Section */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              📅 Upcoming Matches
            </h2>
            <p className="text-lg text-gray-600">Schedule your fantasy teams for future matches</p>
          </div>

          {upcomingError ? (
            <Alert className="border-yellow-200 bg-yellow-50 max-w-2xl mx-auto">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                Unable to load upcoming matches. Please try again later.
              </AlertDescription>
            </Alert>
          ) : upcomingLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-12 w-12 animate-spin text-green-600" />
            </div>
          ) : upcomingMatches && upcomingMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingMatches.map((match) => (
                <Card 
                  key={match.id} 
                  className="overflow-hidden border-2 border-green-300 hover:border-green-500 hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="relative h-32 bg-gradient-to-br from-green-600 to-green-800 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-green-500 text-white font-bold">
                        {match.matchType.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h4 className="text-white font-bold text-lg truncate">{match.name}</h4>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-center text-sm text-gray-600 mb-4">
                      <MapPin className="h-4 w-4 mr-1 text-green-600" />
                      <span className="truncate">{match.venue}</span>
                    </div>

                    <div className="space-y-3 mb-4">
                      {match.teamInfo.map((team, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center gap-3">
                            {team.img && (
                              <img 
                                src={team.img} 
                                alt={team.shortname}
                                className="w-8 h-8 rounded-full object-cover"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).style.display = 'none';
                                }}
                              />
                            )}
                            <span className="font-semibold text-gray-800">
                              {team.shortname || team.name}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1 text-green-600" />
                        <span>{new Date(match.dateTimeGMT).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-1 text-green-600" />
                        <span>{new Date(match.dateTimeGMT).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-2 border-green-200 max-w-2xl mx-auto">
              <CardContent className="py-12 text-center">
                <Trophy className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-500 text-xl">No upcoming matches scheduled.</p>
                <p className="text-gray-400 mt-2">Check back soon for new fixtures!</p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 mt-12 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Footer Logo */}
          <div className="flex justify-center mb-12">
            <img src="/logo-hero.png" alt="HS Cricket" className="h-40" />
          </div>
          
          {/* Footer Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <h5 className="font-bold mb-4 text-green-400">HS Fantasy Cricket</h5>
              <p className="text-sm text-gray-300 leading-relaxed mb-3">
                India's Biggest & Largest Company For Entertainment And Education With Free To Play Model.
              </p>
              <p className="text-sm text-green-400 font-semibold italic">
                It's Never Too Late To Try Something New !!!
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-4 text-green-400">About</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/about" className="hover:text-green-400 transition-colors flex items-center gap-2">→ About Us</a></li>
                <li><a href="/how-to-play" className="hover:text-green-400 transition-colors flex items-center gap-2">→ How To Play</a></li>
                <li><a href="/faq" className="hover:text-green-400 transition-colors flex items-center gap-2">→ FAQ</a></li>
                <li><a href="/contact" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Contact Us</a></li>
                <li><a href="/educational-platform" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Educational Platform</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4 text-green-400">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/terms" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Terms & Conditions</a></li>
                <li><a href="/privacy" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Privacy Policy</a></li>
                <li><a href="/fair-play" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Fair Play Policy</a></li>
                <li><a href="/responsible-gaming" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Responsible Gaming</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4 text-green-400">Company Address</h5>
              <address className="text-sm text-gray-300 not-italic space-y-1">
                <p>Building Number: 44</p>
                <p>Prithviraj Road</p>
                <p>19, Aurangzeb Road</p>
                <p>Near Safdarjung Tomb</p>
                <p>New Delhi, Delhi</p>
                <p>Post Code: 110011</p>
              </address>
            </div>
          </div>

          {/* Legal Disclaimers - Important Information */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-6 mb-8">
            <h4 className="font-bold text-lg mb-4 flex items-center text-green-400">
              <Shield className="mr-2 h-5 w-5" />
              Important Information
            </h4>
            <div className="space-y-2 text-sm text-gray-300">
              <p>• This game is only intended for users over 18 years of age</p>
              <p>• 100% free educational platform for learning cricket strategy</p>
              <p>• This game is for entertainment and educational purposes only</p>
              <p className="pt-3 border-t border-slate-700 text-gray-200">
                <strong className="text-green-400">Educational Fantasy Sports:</strong> We are an educational fantasy cricket platform designed to help cricket fans learn team management, player analysis, and strategic thinking in a fun, interactive way.
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-slate-700 pt-6 text-center">
            <p className="text-gray-300">&copy; 2024 HS Cricket. All rights reserved.</p>
            <p className="text-sm text-gray-400 mt-2">Free-to-play fantasy cricket platform for entertainment and education</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
