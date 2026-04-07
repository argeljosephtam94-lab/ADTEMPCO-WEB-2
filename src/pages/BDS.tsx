import SectionHeader from '@/components/SectionHeader';
import { TrendingUp, Sprout, GraduationCap, Briefcase, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function BDS() {
  return (
    <main className="pt-24">
      <section className="bg-green-900 py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://picsum.photos/seed/agriculture/1920/1080"
            alt="Agriculture"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <SectionHeader
            title="Business Development Services"
            subtitle="BDS Program"
            description="Empowering micro-entrepreneurs and farmers through technical skills, training, and market support."
            centered
            light
          />
        </div>
      </section>

      {/* Programs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-6">
              <SectionHeader
                title="From Microfinance to Entrepreneurship"
                subtitle="Our Mission"
                description="The BDS program is ADTEMPCO's unique initiative to help members transition from micro-borrowers to full-pledged business owners."
              />
              <div className="space-y-4">
                {[
                  'Agricultural technical assistance',
                  'Livelihood skills workshops',
                  'Product development and branding',
                  'Market linkage and distribution',
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-center text-gray-700 font-medium">
                    <CheckCircle2 className="text-green-600" size={20} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/training/800/600"
                alt="Training"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Agricultural Programs', icon: Sprout, desc: 'Support for piggery, poultry, mushroom, coffee, and cassava production.' },
              { title: 'Training & Seminars', icon: GraduationCap, desc: 'Regular workshops on financial literacy, business management, and technical skills.' },
              { title: 'Market Support', icon: Briefcase, desc: 'Helping members find buyers and distribute their products locally and nationally.' },
            ].map((program, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-green-50 rounded-3xl border border-green-100 space-y-4"
              >
                <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center text-white">
                  <program.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-green-950">{program.title}</h3>
                <p className="text-gray-600 leading-relaxed">{program.desc}</p>
                <button className="text-green-700 font-bold flex items-center gap-1 hover:gap-2 transition-all">
                  Learn More <ChevronRight size={18} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Member Success Stories"
            subtitle="Impact"
            description="Real stories of transformation from our BDS program participants."
            centered
          />
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { name: 'Maria Santos', role: 'Coffee Farmer', story: 'With ADTEMPCO\'s seedling loan and technical training, I expanded my 1-hectare farm to 5 hectares, now supplying local coffee shops.' },
              { name: 'Juan Dela Cruz', role: 'Micro-Entrepreneur', story: 'The business management seminar helped me organize my small grocery store. I now have three branches across Bangued.' },
            ].map((member, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex gap-6">
                <div className="w-20 h-20 rounded-full bg-green-100 shrink-0 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${member.name}`} alt={member.name} referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-4">
                  <div className="text-green-600 text-4xl font-serif">"</div>
                  <p className="text-gray-600 italic leading-relaxed">{member.story}</p>
                  <div>
                    <h4 className="font-bold text-green-950">{member.name}</h4>
                    <span className="text-sm text-gray-500">{member.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
