import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES: Record<string, string> = {
  '/auth': 'Sign in', '/dashboard': 'Dashboard', '/upload': 'Submit a report', '/map': 'Map',
  '/community': 'Community', '/verify': 'Verification', '/updates': 'Updates', '/analytics': 'Analytics',
  '/social': 'Social feed', '/leaderboard': 'Leaderboard', '/weather': 'Weather and tide',
  '/emergency-contacts': 'Emergency helplines', '/shelters': 'Relief camps', '/guides': 'Survival guides',
  '/volunteers': 'Volunteers',
};

/** Sets the tab title and returns to the top on every page change. */
export default function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] ? `${TITLES[pathname]} | CoastGuard` : 'CoastGuard';
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
