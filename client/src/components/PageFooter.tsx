import { Link } from "wouter";

export default function PageFooter() {
  return (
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
          <Link href="/">
            <img 
              src="/logo-hero.png" 
              alt="HS Cricket Fantasy" 
              className="h-40 mx-auto cursor-pointer"
            />
          </Link>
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
              <li><Link href="/social-casino-games" className="hover:text-green-400 transition-colors flex items-center gap-2">→ About Social Casino Games</Link></li>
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
  );
}
