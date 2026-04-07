import { motion } from 'motion/react';
import { ChevronRight, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-green-950">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/cooperative/1920/1080?blur=4"
          alt="Cooperative"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950 via-green-950/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10 w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 bg-green-900/50 backdrop-blur-sm border border-green-400/30 px-4 py-2 rounded-full text-green-300 text-xs font-bold uppercase tracking-widest">
            <ShieldCheck size={16} /> Trusted Since 1985
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Empowering <span className="text-green-400">Your Future</span> Through Cooperation
          </h1>
          <p className="text-lg md:text-xl text-green-100 max-w-xl leading-relaxed">
            Join the billionaire cooperative committed to your financial growth and community development. We provide the tools you need to thrive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/membership"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2 shadow-xl shadow-green-600/30"
            >
              Become a Member <ChevronRight size={20} />
            </Link>
            <Link
              to="/services"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2"
            >
              Explore Services
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="text-green-400" size={24} /> ₱1B+
              </div>
              <div className="text-xs text-green-300 uppercase font-bold tracking-wider">Total Assets</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white flex items-center gap-2">
                <Users className="text-green-400" size={24} /> 40+
              </div>
              <div className="text-xs text-green-300 uppercase font-bold tracking-wider">Years Excellence</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white">10+</div>
              <div className="text-xs text-green-300 uppercase font-bold tracking-wider">Branches</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
            <img
              src="https://picsum.photos/seed/abra/800/1000"
              alt="Member Success"
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-600 rounded-full blur-3xl opacity-30 animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-green-400 rounded-full blur-3xl opacity-20" />
        </motion.div>
      </div>
    </section>
  );
}
