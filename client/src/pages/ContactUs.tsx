import PageHero from "@/components/PageHero";
import PageFooter from "@/components/PageFooter";
import { MapPin, Mail, Clock, MessageCircle } from "lucide-react";

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <PageHero 
        title="Contact Us"
        subtitle="We'd love to hear from you!"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <MessageCircle className="w-10 h-10 text-green-600" />
                <h2 className="text-3xl font-bold text-gray-900">Get In Touch</h2>
              </div>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Have questions, feedback, or suggestions? We're here to help! Reach out to us through any of the channels below.
              </p>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-500">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-7 h-7 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900">Office Address</h3>
                      <p className="text-gray-700 leading-relaxed">
                        Building Number: 44, Prithviraj Road<br />
                        19, Aurangzeb Road, Near Safdarjung Tomb<br />
                        New Delhi, Delhi - 110011
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-7 h-7 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900">Email</h3>
                      <a href="mailto:support@hscricket.com" className="text-blue-600 hover:text-blue-700 font-medium">
                        support@hscricket.com
                      </a>
                      <p className="text-gray-600 text-sm mt-1">We typically respond within 24 hours</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-purple-500">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-7 h-7 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-gray-900">Business Hours</h3>
                      <p className="text-gray-700 leading-relaxed">
                        Monday - Friday: 9:00 AM - 6:00 PM IST<br />
                        Saturday: 10:00 AM - 4:00 PM IST<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 text-gray-900">Quick Links</h3>
                <div className="space-y-2">
                  <a href="/faq" className="block text-green-600 hover:text-green-700 font-medium">
                    → Check our FAQ page for instant answers
                  </a>
                  <a href="/how-to-play" className="block text-green-600 hover:text-green-700 font-medium">
                    → Learn How To Play
                  </a>
                  <a href="/responsible-gaming" className="block text-green-600 hover:text-green-700 font-medium">
                    → Responsible Gaming Guidelines
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl border border-gray-100">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Send us a Message</h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Name *</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Email *</label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Subject *</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Message *</label>
                  <textarea 
                    rows={6}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Send Message →
                </button>
                <p className="text-sm text-gray-500 text-center">
                  * Required fields
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Support Info Banner */}
      <section className="py-12 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Need Immediate Help?</h2>
            <p className="text-xl mb-6 text-gray-300">
              Check out our comprehensive FAQ section for instant answers to common questions.
            </p>
            <a 
              href="/faq" 
              className="inline-block bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-xl"
            >
              Visit FAQ →
            </a>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
