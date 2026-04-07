import { motion } from 'motion/react';
import SectionHeader from '@/components/SectionHeader';
import { ShieldCheck, Target, Heart, History, Users, Award, TrendingUp } from 'lucide-react';

export default function About() {
  return (
    <main className="pt-24">
      {/* Page Header */}
      <section className="bg-green-950 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://picsum.photos/seed/history/1920/1080"
            alt="History"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <SectionHeader
            title="Our Story & Heritage"
            subtitle="About ADTEMPCO"
            description="From humble beginnings in 1985 to becoming a billionaire cooperative, our journey is built on trust and member empowerment."
            centered
            light
          />
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-green-600 font-bold uppercase tracking-widest text-sm">
              <History size={20} /> Since 1985
            </div>
            <h2 className="text-4xl font-bold text-green-950">A Legacy of Cooperation</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              ADTEMPCO was founded in 1985 as ADTECCO (Abra Diocesan Teachers and Employees Credit Cooperative). What started as a small group of dedicated teachers and employees has grown into one of the most successful cooperatives in the Philippines.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Over the decades, we expanded our services beyond credit, evolving into a multi-purpose cooperative that serves not just teachers, but the entire community of Abra and beyond. Today, we stand as a billionaire cooperative, a testament to the power of collective effort and integrity.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="p-6 bg-green-50 rounded-2xl">
                <div className="text-3xl font-bold text-green-600 mb-1">1985</div>
                <div className="text-sm font-bold text-green-900 uppercase">Founded</div>
              </div>
              <div className="p-6 bg-green-50 rounded-2xl">
                <div className="text-3xl font-bold text-green-600 mb-1">₱1B+</div>
                <div className="text-sm font-bold text-green-900 uppercase">Assets</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://picsum.photos/seed/legacy/800/600"
              alt="Legacy"
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 space-y-6"
          >
            <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center text-white">
              <Target size={32} />
            </div>
            <h3 className="text-3xl font-bold text-green-950">Our Vision</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              To be the best and most trusted cooperative in Luzon, providing excellent services and empowering members for a better quality of life.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 space-y-6"
          >
            <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center text-white">
              <Heart size={32} />
            </div>
            <h3 className="text-3xl font-bold text-green-950">Our Mission</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              To provide diversified and responsive services through professional management, member participation, and community involvement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Our Core Values"
            subtitle="TIREAI"
            description="The principles that guide every decision we make and every service we provide."
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { name: 'Transparency', icon: ShieldCheck },
              { name: 'Integrity', icon: Award },
              { name: 'Reliability', icon: ShieldCheck },
              { name: 'Equality', icon: Users },
              { name: 'Accountability', icon: ShieldCheck },
              { name: 'Innovation', icon: TrendingUp },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                  <value.icon size={32} />
                </div>
                <span className="font-bold text-green-950">{value.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Our Leadership"
            subtitle="Board & Management"
            description="Guided by experienced professionals dedicated to the cooperative's mission and member welfare."
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Engr. Robert V. Garcia', role: 'General Manager', img: 'https://i.pravatar.cc/150?u=robert' },
              { name: 'Dr. Elena M. Santos', role: 'Chairperson', img: 'https://i.pravatar.cc/150?u=elena' },
              { name: 'Atty. Luis P. Ramos', role: 'Vice Chairperson', img: 'https://i.pravatar.cc/150?u=luis' },
              { name: 'Mrs. Clara T. Diaz', role: 'Treasurer', img: 'https://i.pravatar.cc/150?u=clara' },
            ].map((leader, idx) => (
              <div key={idx} className="text-center space-y-4">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img src={leader.img} alt={leader.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-bold text-green-950">{leader.name}</h4>
                  <p className="text-sm text-green-600">{leader.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
