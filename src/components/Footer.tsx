import { Link } from 'react-router-dom';
import { Facebook, Mail, Phone, MapPin, Award, ShieldCheck, TrendingUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-green-950 text-green-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-xl text-white">ADTEMPCO</span>
              <span className="text-xs uppercase tracking-widest text-green-300">Business Enterprises</span>
            </div>
          </div>
          <p className="text-green-200 text-sm leading-relaxed">
            The best and most trusted cooperative in Luzon, empowering members through financial stability and community development since 1985.
          </p>
          <div className="flex gap-4">
            <a href="https://facebook.com" className="w-10 h-10 rounded-full bg-green-900 flex items-center justify-center hover:bg-green-800 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="mailto:adtempco1985@yahoo.com.ph" className="w-10 h-10 rounded-full bg-green-900 flex items-center justify-center hover:bg-green-800 transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
          <ul className="space-y-4 text-sm">
            <li><Link to="/about" className="hover:text-green-400 transition-colors">Our Story</Link></li>
            <li><Link to="/services" className="hover:text-green-400 transition-colors">Financial Services</Link></li>
            <li><Link to="/membership" className="hover:text-green-400 transition-colors">Membership Benefits</Link></li>
            <li><Link to="/bds" className="hover:text-green-400 transition-colors">Business Development</Link></li>
            <li><Link to="/news" className="hover:text-green-400 transition-colors">Latest News</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="text-green-400 shrink-0" size={18} />
              <span>Corner La Zala & Taft Sts., Zone 4, Bangued, Abra, Philippines</span>
            </li>
            <li className="flex gap-3">
              <Phone className="text-green-400 shrink-0" size={18} />
              <span>(074) 614-6789 / +63 917 858 0761</span>
            </li>
            <li className="flex gap-3">
              <Mail className="text-green-400 shrink-0" size={18} />
              <span>adtempco1985@yahoo.com.ph</span>
            </li>
          </ul>
        </div>

        {/* Trust Badges */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Accreditations</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-900/50 p-3 rounded-lg flex flex-col items-center text-center gap-2">
              <ShieldCheck className="text-green-400" size={24} />
              <span className="text-[10px] uppercase font-bold">CDA Registered</span>
            </div>
            <div className="bg-green-900/50 p-3 rounded-lg flex flex-col items-center text-center gap-2">
              <Award className="text-green-400" size={24} />
              <span className="text-[10px] uppercase font-bold">Award Winning</span>
            </div>
            <div className="bg-green-900/50 p-3 rounded-lg flex flex-col items-center text-center gap-2">
              <TrendingUp className="text-green-400" size={24} />
              <span className="text-[10px] uppercase font-bold">Billionaire Coop</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-green-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-green-400">
        <p>© {new Date().getFullYear()} ADTEMPCO. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
