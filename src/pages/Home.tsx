import { motion } from 'motion/react';
import Hero from '@/components/Hero';
import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';
import { SERVICES, AWARDS } from '@/constants';
import { ShieldCheck, Award, TrendingUp, Users, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />

      {/* Social Proof Strip */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-8">
          <div className="flex items-center gap-4 text-green-900/40 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
            <ShieldCheck size={40} />
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-none">CDA</span>
              <span className="text-[10px] uppercase font-bold tracking-widest">Registered</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-green-900/40 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
            <Award size={40} />
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-none">GAWAD</span>
              <span className="text-[10px] uppercase font-bold tracking-widest">Parangal Winner</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-green-900/40 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
            <TrendingUp size={40} />
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-none">₱1B+</span>
              <span className="text-[10px] uppercase font-bold tracking-widest">Total Assets</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-green-900/40 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
            <Users size={40} />
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-none">40+</span>
              <span className="text-[10px] uppercase font-bold tracking-widest">Years Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Comprehensive Financial Solutions"
            subtitle="Our Services"
            description="Tailored financial products designed to help you save, grow, and achieve your dreams."
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <ServiceCard
                key={service.id}
                {...service}
                index={idx}
              />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-green-600 font-bold text-lg hover:underline"
            >
              View all services and rates <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/trust/800/600"
                alt="Trusted Cooperative"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-green-600 p-8 rounded-3xl text-white shadow-xl max-w-xs hidden md:block">
              <div className="text-4xl font-bold mb-2">40 Years</div>
              <p className="text-sm text-green-100">Of unwavering commitment to our members' success and community prosperity.</p>
            </div>
          </motion.div>

          <div className="space-y-8">
            <SectionHeader
              title="Why Choose ADTEMPCO?"
              subtitle="The Cooperative Advantage"
              description="We are more than just a financial institution. We are a community of members helping members."
            />
            <div className="space-y-6">
              {[
                { title: 'Trusted Since 1985', desc: 'A long history of stability and growth in the Abra region.' },
                { title: 'Billionaire Cooperative', desc: 'Strong financial foundation with over ₱1 Billion in total assets.' },
                { title: 'Member-Owned', desc: 'You are not just a customer; you are an owner with a voice.' },
                { title: 'Award-Winning Excellence', desc: 'Recognized nationally for productivity and service quality.' },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-green-950 mb-1">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-600/20"
            >
              Learn More About Us <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Membership CTA Section */}
      <section className="py-24 bg-green-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://picsum.photos/seed/community/1920/1080"
            alt="Community"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-8">
          <SectionHeader
            title="Ready to Grow With Us?"
            subtitle="Membership"
            description="Join thousands of successful members and start your journey toward financial freedom today."
            centered
            light
          />
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              to="/membership"
              className="bg-white text-green-900 px-10 py-5 rounded-full text-xl font-bold hover:bg-green-50 transition-all shadow-2xl"
            >
              Apply for Membership
            </Link>
            <Link
              to="/contact"
              className="bg-green-800 text-white border border-green-700 px-10 py-5 rounded-full text-xl font-bold hover:bg-green-700 transition-all"
            >
              Inquire Now
            </Link>
          </div>
          <p className="text-green-300 text-sm">Open to all residents of Abra with visible income. No hidden fees.</p>
        </div>
      </section>

      {/* Awards Ticker */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-center text-gray-400 font-bold uppercase tracking-widest text-xs mb-10">Our National Recognitions</h3>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 hover:opacity-100 transition-opacity">
            {AWARDS.map((award, idx) => (
              <div key={idx} className="flex flex-col items-center text-center max-w-[200px]">
                <Award className="text-green-600 mb-2" size={32} />
                <span className="font-bold text-green-950 text-sm">{award.title}</span>
                <span className="text-[10px] text-gray-500 uppercase">{award.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
