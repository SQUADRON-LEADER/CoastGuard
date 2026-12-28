import { ROLES, canReview } from '../../lib/roles';
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  
  LogOut, 
  Menu, 
  X} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher2';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useTranslation();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentPage = location.pathname;

  // One list for desktop and mobile, so phones never lose a page
  const navLinks = [
    { to: '/dashboard', label: t('nav.dashboard') },
    { to: '/map', label: 'Interactive Map' },
    { to: '/weather', label: 'Weather & Tide' },
    { to: '/shelters', label: 'Relief Camps' },
    { to: '/emergency-contacts', label: 'SOS Helplines' },
    { to: '/guides', label: 'Survival Guides' },
    ...(user?.role === 'community_user' ? [{ to: '/upload', label: 'Submit Report' }] : []),
    ...(canReview(user) ? [{ to: '/verify', label: t('nav.verify') }] : []),
    ...(user?.role === 'verifier_protector' ? [{ to: '/analytics', label: t('nav.analytics') }] : []),
    { to: '/community', label: t('nav.community') },
    { to: '/leaderboard', label: t('nav.leaderboard') },
  ];

  // The few daily pages stay on the bar; the rest go under "More" so nothing overflows
  const onBar = ['/dashboard', '/map', user?.role === 'community_user' ? '/upload' : '/verify', '/community'];
  const primary = navLinks.filter(l => onBar.includes(l.to));
  const more = navLinks.filter(l => !onBar.includes(l.to));
  const desktopLink = (to: string) =>
    `rounded-lg px-3 py-2 text-sm font-medium ${currentPage === to ? 'bg-ocean-50 text-ocean-900' : 'text-sand-800 hover:bg-sand-100 hover:text-ocean-900'}`;

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className="bg-white/70 backdrop-blur-2xl border-b border-ocean-100/50 shadow-nav sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center space-x-3 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative flex items-center"
            >
              <img src="/logo.png" alt="CoastGuard Logo" className="h-11 w-11 rounded-full object-cover shadow-sm ring-2 ring-blue-500/20" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-ocean-800 leading-none sm:text-2xl">
                CoastGuard
              </span>
              <span className="text-xs text-ocean-500 font-medium hidden sm:block leading-none mt-0.5">
                Coastal Intelligence
              </span>
            </div>
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center space-x-1 lg:space-x-2">
              {/* Desktop Navigation */}
              <nav aria-label="Main" className="hidden items-center gap-1 whitespace-nowrap lg:flex">
                {primary.map(link => (
                  <Link key={link.to} to={link.to} aria-current={currentPage === link.to ? 'page' : undefined} className={desktopLink(link.to)}>
                    {link.label}
                  </Link>
                ))}
                {/* Keyed by path so the menu closes after choosing a page */}
                <details key={currentPage} className="relative" onKeyDown={e => { if (e.key === 'Escape') e.currentTarget.open = false; }}>
                  <summary className={`cursor-pointer list-none ${desktopLink('')}`}>More ▾</summary>
                  <ul className="absolute right-0 z-20 mt-2 w-52 rounded-xl border border-sand-200 bg-white py-1 shadow-card-hover">
                    {more.map(link => (
                      <li key={link.to}><Link to={link.to} aria-current={currentPage === link.to ? 'page' : undefined} className={`block ${desktopLink(link.to)}`}>{link.label}</Link></li>
                    ))}
                  </ul>
                </details>
              </nav>

              {/* Divider */}
              <div className="hidden lg:block w-px h-6 bg-ocean-200/50 mx-1" />

              {/* Mobile menu button */}
              <button
                className="lg:hidden p-2 text-ocean-800/60 hover:text-ocean-800 hover:bg-ocean-50 rounded-lg transition-all duration-200"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>

              <LanguageSwitcher />

              {/* User Menu */}
              <div className="flex items-center space-x-2 ml-1">
                  <div className="hidden sm:flex items-center space-x-2 px-2.5 py-1.5 rounded-xl"
                    style={{ background: 'rgba(10,37,64,0.05)', border: '1px solid rgba(10,37,64,0.07)' }}
                  >
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${user ? ROLES[user.role].solid : ''}`}>
                      {user && React.createElement(ROLES[user.role].icon, { className: 'h-3.5 w-3.5 text-white', 'aria-hidden': true })}
                    </div>
                    <div className="hidden md:block">
                      <p className="text-xs font-semibold text-ocean-800 max-w-[90px] truncate leading-none" style={{ marginBottom: '2px' }}>{user?.name}</p>
                      <p className="text-sand-700 leading-none" style={{ fontSize: '0.62rem' }}>
                        {user && ROLES[user.role].short}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={logout}
                    className="p-2 text-ocean-800/40 hover:text-coral-600 hover:bg-coral-50 rounded-lg transition-all duration-200"
                    title="Sign out"
                    aria-label="Sign out"
                  >
                    <LogOut className="h-[18px] w-[18px]" />
                  </button>
                </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/auth"
                className="text-sm font-medium text-ocean-800/70 hover:text-ocean-800 transition-colors duration-200"
              >
                {t('nav.login')}
              </Link>
              <Link
                to="/auth?mode=register"
                className="btn-primary text-sm"
              >
                {t('nav.register')}
              </Link>
            </div>
          )}
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-ocean-100/40 bg-white/80 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`block px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                      currentPage === link.to
                        ? 'bg-ocean-50 text-ocean-700'
                        : 'text-ocean-800/60 hover:text-ocean-800 hover:bg-ocean-50/60'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;