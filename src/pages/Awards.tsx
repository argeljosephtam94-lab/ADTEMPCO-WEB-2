import SectionHeader from '@/components/SectionHeader';
import { AWARDS } from '@/constants';
import { Award, Star, ShieldCheck, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

export default function Awards() {
  return (
    <main className="pt-24">
      <section className="bg-green-950 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeader
            title="Excellence Recognized"
            subtitle="Awards & Recognition"
            description="Our commitment to service and productivity has earned us national recognition from the CDA and other prestigious organizations."
            centered
            light
          />
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {AWARDS.map((award, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all flex gap-8 items-center"
              >
                <div className="w-24 h-24 bg-green-50 rounded-3xl flex items-center justify-center text-green-600 shrink-0">
                  <Trophy size={48} />
                </div>
                <div className="space-y-2">
                  <span className="text-green-600 font-bold uppercase tracking-widest text-xs">{award.year}</span>
                  <h3 className="text-2xl font-bold text-green-950">{award.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{award.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Featured Recognition */}
          <div className="mt-24 bg-green-50 rounded-[3rem] p-12 md:p-20 grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                <Star size={14} /> National Nominee
              </div>
              <h2 className="text-4xl font-bold text-green-950">12th National Cooperative Summit</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                ADTEMPCO was honored as a national nominee at the 12th National Cooperative Summit, recognizing our innovative approach to business development and member empowerment.
              </p>
              <div className="flex gap-6">
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-green-600">Top 10</span>
                  <span className="text-xs uppercase font-bold text-gray-500">National Ranking</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-green-600">Gold</span>
                  <span className="text-xs uppercase font-bold text-gray-500">Service Standard</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src="https://picsum.photos/seed/summit/800/600"
                  alt="Summit"
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-green-600 rounded-full flex items-center justify-center text-white shadow-xl">
                <ShieldCheck size={64} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
