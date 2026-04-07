import SectionHeader from '@/components/SectionHeader';
import { CheckCircle2, FileText, UserPlus, CreditCard, Users, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Membership() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="bg-green-600 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeader
            title="Become a Member Today"
            subtitle="Join ADTEMPCO"
            description="Start your journey toward financial freedom and community empowerment. Membership is open to all residents of Abra with visible income."
            centered
            light
          />
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Exclusive Member Benefits"
            subtitle="Why Join Us?"
            description="As a member-owner, you enjoy privileges that traditional banks simply don't offer."
            centered
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Profit Sharing', desc: 'Receive annual dividends and patronage refunds based on your participation.' },
              { title: 'Loan Access', desc: 'Get access to low-interest loans for personal, business, or agricultural needs.' },
              { title: 'High Savings Interest', desc: 'Your deposits earn more with us than with traditional commercial banks.' },
              { title: 'Consumer Privileges', desc: 'Enjoy discounts and special promos at our cooperative stores.' },
              { title: 'Skills Training', desc: 'Free access to Business Development (BDS) seminars and workshops.' },
              { title: 'Mutual Aid', desc: 'Benefit from our mutual aid and insurance programs for your peace of mind.' },
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-green-50 rounded-3xl border border-green-100 space-y-4"
              >
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-green-950">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="How to Join in 3 Easy Steps"
            subtitle="Application Process"
            centered
          />
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Fill Out Form', desc: 'Complete the membership application form online or at any branch.', icon: FileText },
              { step: '02', title: 'Submit Documents', desc: 'Provide necessary IDs and proof of income for verification.', icon: UserPlus },
              { step: '03', title: 'Pay Share Capital', desc: 'Deposit your initial share capital and membership fee to activate.', icon: CreditCard },
            ].map((item, idx) => (
              <div key={idx} className="relative text-center space-y-6">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-green-600 shadow-xl mx-auto relative z-10 border-4 border-green-50">
                  <item.icon size={40} />
                </div>
                <div className="space-y-2">
                  <span className="text-green-600 font-black text-4xl opacity-20">{item.step}</span>
                  <h3 className="text-2xl font-bold text-green-950">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-green-200 -z-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="What Our Members Say"
            subtitle="Testimonials"
            centered
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Ricardo Gomez', role: 'Teacher', text: 'ADTEMPCO helped me build my dream home through their housing loan. The interest rates are much better than banks!' },
              { name: 'Liza Pineda', role: 'Market Vendor', text: 'The microfinance program gave me the capital I needed to grow my small business. I am now a proud store owner.' },
              { name: 'Antonio Cruz', role: 'Retiree', text: 'I trust ADTEMPCO with my life savings. The annual dividends provide me with extra income during my retirement.' },
            ].map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
                <div className="text-green-600 text-4xl font-serif">"</div>
                <p className="text-gray-600 italic">{t.text}</p>
                <div className="pt-4 border-t border-gray-50">
                  <h4 className="font-bold text-green-950">{t.name}</h4>
                  <span className="text-xs text-green-600 uppercase font-bold">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 bg-green-950 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-600 rounded-full blur-[100px] opacity-20" />
          <div className="relative z-10 space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold">Requirements Checklist</h2>
              <p className="text-green-200">Make sure you have these ready for a smooth application.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-green-400 flex items-center gap-2">
                  <Users size={20} /> Eligibility
                </h3>
                <ul className="space-y-3 text-green-100">
                  <li className="flex gap-2 items-start"><CheckCircle2 className="text-green-400 shrink-0" size={18} /> Resident of Abra</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 className="text-green-400 shrink-0" size={18} /> At least 18 years old</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 className="text-green-400 shrink-0" size={18} /> With visible source of income</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-green-400 flex items-center gap-2">
                  <FileText size={20} /> Documents
                </h3>
                <ul className="space-y-3 text-green-100">
                  <li className="flex gap-2 items-start"><CheckCircle2 className="text-green-400 shrink-0" size={18} /> 2x2 ID Picture (2 copies)</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 className="text-green-400 shrink-0" size={18} /> Valid Government ID</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 className="text-green-400 shrink-0" size={18} /> Proof of Income / Payslip</li>
                </ul>
              </div>
            </div>
            <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2">
                Download Application Form <ArrowRight size={20} />
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-bold transition-all">
                Inquire Online
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
