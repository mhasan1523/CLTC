import { PageType } from '../App';
import { motion } from 'motion/react';
import { VerifiedBadge } from './VerifiedBadge';

interface NavigationProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  isVerified: boolean;
}

export function Navigation({ currentPage, onNavigate, isVerified }: NavigationProps) {
  const navItems: { label: string; page: PageType }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Platform', page: 'platform' },
    { label: 'Community', page: 'community' },
    { label: 'Rewards', page: 'rewards' },
    { label: 'Account', page: 'account' },
    { label: 'CLTC', page: 'cltc' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 hidden md:block">
      <div className="absolute inset-0 glass border-b border-white/[0.06]"></div>
      <div className="relative max-w-[1400px] mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          <motion.button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-lg font-semibold text-white tracking-tight"
            whileHover={{ opacity: 0.8 }}
            whileTap={{ scale: 0.98 }}
          >
            Aruconnect
            {isVerified && <VerifiedBadge size="sm" />}
          </motion.button>

          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <motion.button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                  currentPage === item.page
                    ? 'text-white'
                    : 'text-[#71717A] hover:text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {item.label}
                {currentPage === item.page && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/[0.06] rounded-lg"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          <motion.button
            onClick={() => onNavigate(isVerified ? 'submit-task' : 'signup')}
            className="px-5 py-2 bg-[#39D353] text-[#0A0A0F] text-sm font-semibold rounded-lg hover:bg-[#39D353]/90 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isVerified ? 'Start a Project' : 'Sign Up'}
          </motion.button>
        </div>
      </div>
    </nav>
  );
}