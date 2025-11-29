import { Link } from "wouter";
import { getLoginUrl } from "@/const";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section with Logo and Buttons */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        {/* Dot Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        />
        
        {/* Header Area (Logo + Buttons) */}
        <div className="relative container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link href="/">
              <img 
                src="/logo-hero.png" 
                alt="HS Cricket Fantasy" 
                className="h-29 cursor-pointer"
              />
            </Link>
            <div className="flex items-center gap-4">
              <a
                href={getLoginUrl()}
                className="px-6 py-2 text-white border border-white/30 rounded-lg hover:bg-white/10 transition-all"
              >
                Login
              </a>
              <a
                href={getLoginUrl()}
                className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
              >
                Register
              </a>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative container mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-green-400">HS Cricket</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            India's Premier Free-to-Play Fantasy Cricket Platform
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                <strong>HS Cricket</strong> was born from a simple yet powerful idea: fantasy cricket should be accessible to everyone, regardless of their financial means. Founded by passionate cricket enthusiasts who believe in the power of strategic thinking and community, we set out to create a platform that combines entertainment, education, and the love of cricket.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                In a market dominated by real-money gaming platforms, we saw an opportunity to do something different. We envisioned a space where cricket fans could test their strategic skills, learn about the game, and compete with fellow enthusiasts - all without any financial risk or pressure.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, <strong>HS Cricket</strong> stands as India's largest free-to-play fantasy cricket platform, serving thousands of cricket enthusiasts who share our passion for the game. We're proud to be classified as a Social Casino Game - a platform that prioritizes fun, learning, and community over monetary gains.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Mission */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To democratize fantasy cricket by providing a completely free, safe, and educational platform where cricket enthusiasts can develop strategic thinking skills, deepen their understanding of the game, and connect with a vibrant community of fellow fans - all without any financial barriers or risks.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To become the world's most trusted and beloved free-to-play fantasy sports platform, setting the standard for ethical, educational, and entertaining gaming experiences that celebrate the spirit of cricket and foster a global community of strategic thinkers and sports enthusiasts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: "💡",
                title: "Innovation",
                description: "Pioneering free-to-play fantasy cricket with cutting-edge features and user experience"
              },
              {
                icon: "❤️",
                title: "Passion",
                description: "Celebrating the love of cricket through engaging strategic gameplay and community"
              },
              {
                icon: "🛡️",
                title: "Integrity",
                description: "Maintaining the highest standards of fairness, transparency, and ethical conduct"
              },
              {
                icon: "🎓",
                title: "Education",
                description: "Helping users learn cricket strategy, team management, and analytical thinking"
              }
            ].map((value, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We're Different Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Why We're Different</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "100% Free Forever",
                description: "No hidden charges, no premium tiers, no pay-to-win mechanics. Everyone plays on equal footing.",
                icon: "🎁"
              },
              {
                title: "Educational Focus",
                description: "We're not just about entertainment - we help you develop analytical skills and cricket knowledge.",
                icon: "📚"
              },
              {
                title: "Safe Environment",
                description: "No real money gambling means no financial risk, addiction concerns, or legal gray areas.",
                icon: "🛡️"
              },
              {
                title: "Community First",
                description: "We prioritize building a positive, supportive community of cricket enthusiasts over profits.",
                icon: "👥"
              },
              {
                title: "Transparent Operations",
                description: "Clear rules, fair scoring, and open communication. No hidden algorithms or unfair advantages.",
                icon: "🔍"
              },
              {
                title: "Responsible Gaming",
                description: "Strict age verification, geographic restrictions, and commitment to ethical gaming practices.",
                icon: "⚖️"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-500 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Community Today</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience fantasy cricket the way it should be - free, fair, and fun for everyone.
          </p>
          <a
            href={getLoginUrl()}
            className="inline-block px-8 py-4 bg-white text-green-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl"
          >
            Get Started - It's Free!
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        {/* Dot Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        />
        
        <div className="relative container mx-auto px-4">
          {/* Logo */}
          <div className="text-center mb-12">
            <img 
              src="/logo-hero.png" 
              alt="HS Cricket Fantasy" 
              className="h-40 mx-auto"
            />
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h5 className="font-bold mb-4 text-green-400">HS Fantasy Cricket</h5>
              <p className="text-sm text-gray-300 mb-3">
                India's Biggest & Largest Company For Entertainment And Education With Free To Play Model.
              </p>
              <p className="text-sm text-green-400 italic">
                It's Never Too Late To Try Something New !!!
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-4 text-green-400">About</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link href="/about" className="hover:text-green-400 transition-colors flex items-center gap-2">→ About Us</Link></li>
                <li><Link href="/how-to-play" className="hover:text-green-400 transition-colors flex items-center gap-2">→ How To Play</Link></li>
                <li><Link href="/faq" className="hover:text-green-400 transition-colors flex items-center gap-2">→ FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4 text-green-400">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link href="/terms" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Terms & Conditions</Link></li>
                <li><Link href="/privacy" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Privacy Policy</Link></li>
                <li><Link href="/fair-play" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Fair Play Policy</Link></li>
                <li><Link href="/responsible-gaming" className="hover:text-green-400 transition-colors flex items-center gap-2">→ Responsible Gaming</Link></li>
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

          {/* Important Information */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-green-500/20">
            <h6 className="font-bold mb-4 text-green-400 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Important Information
            </h6>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• This game is only intended for users over 18 years of age</li>
              <li>• This is not real money gaming and does not offer prizes of real-world value</li>
              <li>• This game is for entertainment and educational purposes only</li>
              <li>• Not available in: Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, Telangana</li>
            </ul>
            <p className="mt-4 text-sm text-gray-400">
              <span className="text-green-400 font-semibold">Social Casino Game:</span> We are classified as a Social Casino Game - a free-to-play fantasy cricket platform that simulates fantasy sports without offering real money prizes.
            </p>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-gray-400 border-t border-gray-700 pt-8">
            <p>© 2024 HS Cricket. All rights reserved.</p>
            <p className="mt-2">Free-to-play fantasy cricket platform for entertainment and education</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
