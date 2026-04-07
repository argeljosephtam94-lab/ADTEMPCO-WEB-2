import SectionHeader from '@/components/SectionHeader';
import { PiggyBank, HandCoins, ShoppingCart, TrendingUp, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const serviceDetails = [
  {
    id: 'savings',
    title: 'Savings & Deposits',
    icon: PiggyBank,
    description: 'Secure and grow your wealth with our member-exclusive deposit programs.',
    features: [
      'Regular Savings with competitive interest',
      'Time Deposits for long-term growth',
      'Special Savings for specific goals',
      'Kiddie Savings for the younger generation',
    ],
    color: 'bg-green-600',
  },
  {
    id: 'loans',
    title: 'Loans & Credit',
    icon: HandCoins,
    description: 'Flexible financing options to support your personal and professional needs.',
    features: [
      'Salary Loans for employees',
      'Agricultural Loans for farmers',
      'Housing & Real Estate Loans',
      'Microfinance for small businesses',
    ],
    color: 'bg-green-700',
  },
  {
    id: 'consumer',
    title: 'Consumer Store',
    icon: ShoppingCart,
    description: 'Quality goods and services available at member-exclusive prices.',
    features: [
      'Grocery and household items',
      'Agricultural supplies',
      'Member loyalty discounts',
      'Patronage refund eligibility',
    ],
    color: 'bg-orange-600',
  },
  {
    id: 'bds',
    title: 'Business Development',
    icon: TrendingUp,
    description: 'Empowering members through skills training and entrepreneurial support.',
    features: [
      'Livelihood skills training',
      'Market linkage for products',
      'Agricultural technical support',
      'Micro-entrepreneur mentorship',
    ],
    color: 'bg-purple-600',
  },
];

export default function Services() {
  return (
    <main className="pt-24">
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Our Financial Services"
            subtitle="What We Offer"
            description="Discover a wide range of financial products and services designed to empower our members and the community."
            centered
          />

          <div className="space-y-12">
            {serviceDetails.map((service, idx) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col lg:flex-row"
              >
                <div className={`lg:w-1/3 ${service.color} p-12 text-white flex flex-col justify-center items-center text-center`}>
                  <service.icon size={80} strokeWidth={1.5} />
                  <h3 className="text-3xl font-bold mt-6">{service.title}</h3>
                </div>
                <div className="lg:w-2/3 p-12 space-y-8">
                  <div>
                    <h4 className="text-xl font-bold text-green-950 mb-4">Overview</h4>
                    <p className="text-gray-600 text-lg leading-relaxed">{service.description}</p>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-green-950 mb-4">Key Features</h4>
                    <ul className="grid md:grid-cols-2 gap-4">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex gap-3 items-start">
                          <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4">
                    <button className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-all flex items-center gap-2">
                      Inquire About This Service <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeader
            title="The Cooperative Advantage"
            subtitle="Why Choose Us Over Banks?"
            centered
          />
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-green-950 text-white">
                  <th className="p-6 text-left rounded-tl-2xl">Features</th>
                  <th className="p-6 text-center">Traditional Banks</th>
                  <th className="p-6 text-center rounded-tr-2xl bg-green-800">ADTEMPCO</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-b border-gray-100">
                  <td className="p-6 font-bold">Ownership</td>
                  <td className="p-6 text-center">Stockholders</td>
                  <td className="p-6 text-center font-bold text-green-600 bg-green-50/50">Members (Like You!)</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-6 font-bold">Interest Rates</td>
                  <td className="p-6 text-center">Market Driven</td>
                  <td className="p-6 text-center font-bold text-green-600 bg-green-50/50">Highly Competitive</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-6 font-bold">Profits</td>
                  <td className="p-6 text-center">Kept by Bank</td>
                  <td className="p-6 text-center font-bold text-green-600 bg-green-50/50">Returned as Dividends</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="p-6 font-bold">Community Impact</td>
                  <td className="p-6 text-center">Limited</td>
                  <td className="p-6 text-center font-bold text-green-600 bg-green-50/50">Direct Local Investment</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
