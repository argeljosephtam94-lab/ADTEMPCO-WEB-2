import SectionHeader from '@/components/SectionHeader';
import { Calendar, ArrowRight, Tag, User } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const newsItems = [
  {
    title: 'ADTEMPCO Surpasses ₱1 Billion in Total Assets',
    date: 'March 15, 2026',
    category: 'Milestone',
    author: 'Admin',
    excerpt: 'A historic achievement for our cooperative as we reach billionaire status, reflecting the trust and participation of our members.',
    image: 'https://picsum.photos/seed/billion/800/500'
  },
  {
    title: 'Upcoming General Assembly 2026',
    date: 'April 20, 2026',
    category: 'Announcement',
    author: 'Board of Directors',
    excerpt: 'Join us for our annual General Assembly. Your voice matters in shaping the future of our cooperative.',
    image: 'https://picsum.photos/seed/assembly/800/500'
  },
  {
    title: 'New Agri-Loan Program for Coffee Farmers',
    date: 'February 10, 2026',
    category: 'Services',
    author: 'BDS Team',
    excerpt: 'We are launching a specialized loan program to support coffee farmers in Abra with technical training and seedling support.',
    image: 'https://picsum.photos/seed/coffee/800/500'
  },
  {
    title: 'ADTEMPCO Receives CDA Gawad Parangal',
    date: 'January 05, 2026',
    category: 'Awards',
    author: 'Management',
    excerpt: 'Recognized as the Most Outstanding Cooperative in the Philippines for our commitment to service excellence.',
    image: 'https://picsum.photos/seed/award-news/800/500'
  }
];

export default function News() {
  return (
    <main className="pt-24">
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            title="Latest News & Announcements"
            subtitle="Stay Updated"
            description="Keep track of our latest milestones, community events, and important announcements."
            centered
          />

          <div className="grid md:grid-cols-2 gap-12">
            {newsItems.map((item, idx) => (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-10 space-y-6">
                  <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                    <span className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full">
                      <Tag size={14} /> {item.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> {item.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={14} /> {item.author}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-green-950 group-hover:text-green-600 transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.excerpt}
                  </p>
                  <Link
                    to={`/news/${idx}`}
                    className="inline-flex items-center gap-2 text-green-600 font-bold hover:gap-3 transition-all"
                  >
                    Read Full Article <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="mt-24 bg-green-950 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-green-600 rounded-full blur-[120px] opacity-20" />
            <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold">Subscribe to Our Newsletter</h2>
              <p className="text-green-200 text-lg">Get the latest updates, promos, and announcements delivered straight to your inbox.</p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-grow bg-white/10 border border-white/20 rounded-full px-8 py-4 text-white placeholder:text-green-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-full font-bold transition-all shadow-lg shadow-green-600/20"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-green-400">We respect your privacy. Unsubscribe at any time.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
