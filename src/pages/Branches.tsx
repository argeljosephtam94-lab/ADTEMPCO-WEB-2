import SectionHeader from '@/components/SectionHeader';
import { BRANCHES } from '@/constants';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function Branches() {
  return (
    <main className="pt-24">
      <section className="bg-green-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Our Branch Network"
            subtitle="Find Us"
            description="We are growing to serve you better. Visit any of our branches for personalized financial services."
            centered
          />

          {/* Map Placeholder */}
          <div className="w-full h-[400px] bg-gray-200 rounded-[3rem] mb-16 overflow-hidden relative shadow-inner border-4 border-white">
            <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-500 space-y-4">
              <MapPin size={48} className="animate-bounce" />
              <p className="font-bold text-lg">Interactive Map Loading...</p>
              <p className="text-sm">Bangued • Pangasinan • La Union • Baguio</p>
            </div>
            {/* In a real app, you'd embed Google Maps here */}
            <img
              src="https://picsum.photos/seed/map/1200/400"
              alt="Map"
              className="w-full h-full object-cover opacity-50"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {BRANCHES.map((branch, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all group"
              >
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-green-950 group-hover:text-green-600 transition-colors">{branch.name}</h3>
                  <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                    <MapPin size={20} />
                  </div>
                </div>
                <div className="space-y-4 text-gray-600">
                  <div className="flex gap-3 items-start">
                    <MapPin className="text-green-600 shrink-0 mt-1" size={18} />
                    <span>{branch.address}</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <Phone className="text-green-600 shrink-0" size={18} />
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <Mail className="text-green-600 shrink-0" size={18} />
                    <span>{branch.email}</span>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Clock className="text-green-600 shrink-0 mt-1" size={18} />
                    <span className="text-sm">{branch.hours}</span>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-50 flex gap-4">
                  <button className="flex-grow bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2">
                    Get Directions <ExternalLink size={16} />
                  </button>
                  <button className="px-6 border border-gray-200 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all">
                    Call
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HQ Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl">
            <img
              src="https://picsum.photos/seed/hq/800/600"
              alt="Headquarters"
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-8">
            <SectionHeader
              title="Our Main Office"
              subtitle="Headquarters"
              description="Located in the heart of Bangued, our main office serves as the central hub for all ADTEMPCO operations."
            />
            <div className="p-8 bg-green-950 text-white rounded-3xl space-y-4">
              <h4 className="text-xl font-bold text-green-400">Bangued Main Office</h4>
              <p className="text-green-100 leading-relaxed">
                Visit us for membership applications, loan processing, and general inquiries. Our friendly staff is ready to assist you.
              </p>
              <div className="pt-4 flex gap-4">
                <div className="flex flex-col">
                  <span className="text-xs uppercase font-bold text-green-400">Phone</span>
                  <span className="font-bold">(074) 614-6789</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase font-bold text-green-400">Email</span>
                  <span className="font-bold">adtempco1985@yahoo.com.ph</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
