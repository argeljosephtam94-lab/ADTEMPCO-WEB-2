import SectionHeader from '@/components/SectionHeader';
import { Mail, Phone, MapPin, Facebook, Send, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <main className="pt-24">
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Get in Touch"
            subtitle="Contact Us"
            description="Have questions about membership, loans, or our services? Our team is here to help you."
            centered
          />

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-green-950 text-white p-12 rounded-[3rem] space-y-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-600 rounded-full blur-[60px] opacity-30" />
                <div className="relative z-10 space-y-8">
                  <h3 className="text-2xl font-bold">Contact Information</h3>
                  <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 bg-green-900 rounded-2xl flex items-center justify-center text-green-400 shrink-0">
                        <Phone size={24} />
                      </div>
                      <div>
                        <div className="text-xs uppercase font-bold text-green-400 mb-1">Call Us</div>
                        <div className="font-bold">(074) 614-6789</div>
                        <div className="text-sm text-green-200">+63 917 858 0761</div>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 bg-green-900 rounded-2xl flex items-center justify-center text-green-400 shrink-0">
                        <Mail size={24} />
                      </div>
                      <div>
                        <div className="text-xs uppercase font-bold text-green-400 mb-1">Email Us</div>
                        <div className="font-bold break-all">adtempco1985@yahoo.com.ph</div>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 bg-green-900 rounded-2xl flex items-center justify-center text-green-400 shrink-0">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <div className="text-xs uppercase font-bold text-green-400 mb-1">Visit Us</div>
                        <div className="font-bold">Bangued Main Office</div>
                        <div className="text-sm text-green-200">Corner La Zala & Taft Sts., Zone 4, Bangued, Abra</div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-8 border-t border-green-900 flex gap-4">
                    <a href="#" className="w-12 h-12 bg-green-900 rounded-full flex items-center justify-center hover:bg-green-800 transition-all">
                      <Facebook size={24} />
                    </a>
                    <a href="#" className="w-12 h-12 bg-green-900 rounded-full flex items-center justify-center hover:bg-green-800 transition-all">
                      <MessageCircle size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gray-50 p-12 rounded-[3rem] border border-gray-100"
              >
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-green-950 ml-2">Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-green-950 ml-2">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-green-950 ml-2">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+63 9XX XXX XXXX"
                        className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-green-950 ml-2">Inquiry Type</label>
                      <select className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all">
                        <option>General Inquiry</option>
                        <option>Membership Application</option>
                        <option>Loan Inquiry</option>
                        <option>Business Development</option>
                        <option>Feedback</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-green-950 ml-2">Message</label>
                    <textarea
                      placeholder="How can we help you?"
                      rows={5}
                      className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all resize-none"
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-600/20"
                  >
                    Send Message <Send size={20} />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Locator Teaser */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl font-bold text-green-950">Prefer to Visit Us in Person?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">We have branches across Abra, Pangasinan, La Union, and Baguio. Find the one nearest to you.</p>
          <div className="pt-4">
            <a
              href="/branches"
              className="inline-flex items-center gap-2 bg-white text-green-600 border border-green-100 px-8 py-4 rounded-full font-bold hover:bg-green-50 transition-all shadow-sm"
            >
              View All Branches <MapPin size={20} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
