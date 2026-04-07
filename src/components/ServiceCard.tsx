import { motion } from 'motion/react';
import { LucideIcon, PiggyBank, HandCoins, ShoppingCart, TrendingUp, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const iconMap: Record<string, LucideIcon> = {
  PiggyBank,
  HandCoins,
  ShoppingCart,
  TrendingUp,
};

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
  index: number;
  key?: string | number;
}

export default function ServiceCard({ id, title, description, icon, index }: ServiceCardProps) {
  const Icon = iconMap[icon] || PiggyBank;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
        <Icon size={32} />
      </div>
      <h3 className="text-2xl font-bold text-green-950 mb-4">{title}</h3>
      <p className="text-gray-600 mb-8 flex-grow leading-relaxed">
        {description}
      </p>
      <Link
        to={`/services#${id}`}
        className="inline-flex items-center gap-2 text-green-600 font-bold hover:gap-3 transition-all"
      >
        Learn More <ChevronRight size={18} />
      </Link>
    </motion.div>
  );
}
