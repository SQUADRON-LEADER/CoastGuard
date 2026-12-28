import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Anchor, 
  Shield,
  Users,
  Map,
  AlertTriangle,
  Heart,
  Globe,
  ArrowUp,
  Waves
} from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ocean-800 text-white relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <img src="/logo.png" alt="CoastGuard Logo" className="h-10 w-10 rounded-full object-cover shadow-md ring-2 ring-white/20" />
                <div>
                  <h3 className="text-xl font-bold text-white">
                    CoastGuard
                  </h3>
                  <p className="text-ocean-300 text-xs">Coastal Intelligence Platform</p>
                </div>
              </div>
              
              <p className="text-ocean-300/80 leading-relaxed text-sm">
                Empowering coastal communities through collaborative monitoring and real-time reporting. 
                Together, we protect our precious marine ecosystems and ensure safer shores for everyone.
              </p>
              
              <div className="flex items-center space-x-2 text-ocean-400">
                <Waves className="h-4 w-4" />
                <span className="text-xs font-medium">Guardians of the Coast since 2024</span>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <h4 className="text-sm font-semibold text-ocean-300 uppercase tracking-wider flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                Quick Access
              </h4>
              <ul className="space-y-3">
                {[
                  { name: 'Report Incident', link: '/upload', icon: AlertTriangle },
                  { name: 'Interactive Map', link: '/map', icon: Map },
                  { name: 'Community Feed', link: '/community', icon: Users },
                  { name: 'Verification Center', link: '/verify', icon: Shield },
                  { name: 'Leaderboard', link: '/leaderboard', icon: Heart },
                  { name: 'Updates & News', link: '/updates', icon: Globe },
                ].map((item) => (
                  <li key={item.name}>
                    <Link 
                      to={item.link} 
                      className="flex items-center space-x-2 text-ocean-300/70 hover:text-white transition-colors duration-200 text-sm py-0.5"
                    >
                      <item.icon className="h-3.5 w-3.5" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Safety resources */}
            <div className="space-y-6">
              <h4 className="text-sm font-semibold text-ocean-200">Stay safe</h4>
              <ul className="space-y-3">
                {[
                  { name: 'Survival guides', link: '/guides' },
                  { name: 'Relief camps', link: '/shelters' },
                  { name: 'Weather and tide', link: '/weather' },
                  { name: 'All helplines', link: '/emergency-contacts' },
                ].map((item) => (
                  <li key={item.name}>
                    <Link to={item.link} className="text-ocean-200 hover:text-white text-sm py-0.5 block">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Emergency numbers */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-ocean-200">In an emergency, call</h4>
              <ul className="space-y-1">
                {[
                  { name: 'National emergency', number: '112' },
                  { name: 'Coast Guard', number: '1554' },
                  { name: 'Disaster helpline', number: '1078' },
                  { name: 'NDRF control room', number: '+91 97110 77372' },
                ].map((item) => (
                  <li key={item.number}>
                    <a href={`tel:${item.number.replace(/ /g, '')}`} className="flex min-h-[44px] items-center justify-between gap-3 text-sm text-ocean-200 hover:text-white">
                      <span>{item.name}</span>
                      <span className="font-semibold text-white tabular-nums">{item.number}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a href="https://github.com/SQUADRON-LEADER/CoastGuard" target="_blank" rel="noreferrer" className="inline-block text-sm text-ocean-200 underline hover:text-white">
                Source code and issue tracker
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-ocean-700/30 bg-ocean-900/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              
              {/* Copyright */}
              <div className="text-xs text-ocean-400">
                © {currentYear} CoastGuard. Released under the MIT License.
              </div>

              {/* Back to Top */}
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center space-x-2 text-ocean-400 hover:text-white transition-colors duration-200 text-xs"
              >
                <span className="text-sm">Back to Top</span>
                <ArrowUp className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Additional Info */}
            <div className="mt-4 pt-4 border-t border-ocean-700/20 text-center">
              <p className="text-xs text-ocean-500">
                Built with care for coastal communities worldwide · 
                Powered by community collaboration and cutting-edge technology
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 right-10 opacity-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <Anchor className="h-24 w-24 text-cyan-400" />
        </motion.div>
      </div>
      
      <div className="absolute bottom-20 left-10 opacity-10">
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Waves className="h-16 w-16 text-blue-400" />
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
