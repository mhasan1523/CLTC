import { motion } from 'motion/react';
import { PageType } from '../App';
import { Gift } from 'lucide-react';

interface MobileHeaderProps {
  onNavigate: (page: PageType) => void;
}

export function MobileHeader({ onNavigate }: MobileHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 md:hidden">
      <div className="absolute inset-0 glass border-b border-white/[0.06]"></div>
      <div className="relative px-4 py-3 flex items-center justify-between">
        {/* Weekly Prize Icon */}
        <motion.button
          onClick={() => onNavigate('rewards')}
          className="w-9 h-9 rounded-full bg-[#39D353] flex items-center justify-center shadow-[0_0_16px_rgba(57,211,83,0.25)]"
          whileTap={{ scale: 0.9 }}
        >
          <Gift className="h-4 w-4 text-[#0A0A0F]" strokeWidth={2.5} />
        </motion.button>

        {/* Logo */}
        <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-base font-semibold text-white tracking-tight">
          Aruconnect
        </h1>

        {/* Spacer for balance */}
        <div className="w-9 h-9"></div>
      </div>
    </header>
  );
}