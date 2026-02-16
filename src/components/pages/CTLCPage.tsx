import { motion } from 'motion/react';
import { PageType } from '../../App';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface CTLCPageProps {
  onNavigate: (page: PageType) => void;
}

type FilterType = 'all' | 'updates' | 'announcements' | 'maintenance' | 'roadmap';

interface Update {
  tag: 'UPDATE' | 'VERSION' | 'ANNOUNCEMENT' | 'MAINTENANCE' | 'ROADMAP';
  title: string;
  date: string;
  description: string;
  category: FilterType;
}

export function CTLCPage({ onNavigate }: CTLCPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const updates: Update[] = [
    {
      tag: 'VERSION',
      title: 'Platform v2.4.1 Released',
      date: 'Dec 15, 2024',
      description: 'Enhanced verification flow, improved performance on mobile devices, and bug fixes for creator dashboard.',
      category: 'updates',
    },
    {
      tag: 'ANNOUNCEMENT',
      title: 'Weekly Prize Draw Now Live',
      date: 'Dec 14, 2024',
      description: 'We\'re excited to launch our Weekly Prize Draw system. Creators and clients can now earn rewards through platform engagement.',
      category: 'announcements',
    },
    {
      tag: 'ROADMAP',
      title: 'Q1 2025: Advanced Analytics Dashboard',
      date: 'Dec 10, 2024',
      description: 'Coming soon - comprehensive analytics for creators to track project performance, engagement metrics, and earnings.',
      category: 'roadmap',
    },
    {
      tag: 'UPDATE',
      title: 'Improved Messaging System',
      date: 'Dec 8, 2024',
      description: 'Enhanced DM interface with read receipts, typing indicators, and media preview support.',
      category: 'updates',
    },
    {
      tag: 'MAINTENANCE',
      title: 'Scheduled Server Maintenance',
      date: 'Dec 5, 2024',
      description: 'Platform will be offline for maintenance on Dec 12 from 2-4 AM UTC. Expect improved performance after.',
      category: 'maintenance',
    },
    {
      tag: 'VERSION',
      title: 'Platform v2.4.0 Released',
      date: 'Dec 1, 2024',
      description: 'Major update including project tracking improvements, new verification badges, and creator portfolio enhancements.',
      category: 'updates',
    },
    {
      tag: 'ANNOUNCEMENT',
      title: 'New Creator Verification Process',
      date: 'Nov 28, 2024',
      description: 'Introducing our enhanced 3-step identity verification system for trusted creator-client relationships.',
      category: 'announcements',
    },
    {
      tag: 'ROADMAP',
      title: 'Q2 2025: Mobile App Launch',
      date: 'Nov 25, 2024',
      description: 'Native iOS and Android apps in development. Full platform functionality with offline support.',
      category: 'roadmap',
    },
    {
      tag: 'UPDATE',
      title: 'Community Feed Improvements',
      date: 'Nov 20, 2024',
      description: 'Enhanced feed algorithm, better content discovery, and improved engagement tools for creators.',
      category: 'updates',
    },
  ];

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Updates', value: 'updates' },
    { label: 'Announcements', value: 'announcements' },
    { label: 'Maintenance', value: 'maintenance' },
    { label: 'Roadmap', value: 'roadmap' },
  ];

  const filteredUpdates = activeFilter === 'all' 
    ? updates 
    : updates.filter(update => update.category === activeFilter);

  const getTagColor = (tag: Update['tag']) => {
    switch (tag) {
      case 'VERSION':
      case 'UPDATE':
        return 'bg-[#39D353]/10 text-[#39D353] border-[#39D353]/20';
      case 'ANNOUNCEMENT':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'MAINTENANCE':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'ROADMAP':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    }
  };

  return (
    <div className="min-h-screen pt-16 md:pt-20 pb-8">
      <div className="max-w-[900px] mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            CLTC
          </h1>
          <p className="text-lg text-gray-400">
            Platform Updates & Announcements
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 overflow-x-auto"
        >
          <div className="flex gap-2 pb-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeFilter === filter.value
                    ? 'bg-[#39D353] text-[#0A0A0F]'
                    : 'bg-[#1a1d24] text-gray-400 hover:bg-[#1a1d24]/80 hover:text-white border border-[#2a2d34]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Updates Feed */}
        <div className="space-y-4">
          {filteredUpdates.map((update, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#1a1d24] border border-[#2a2d34] rounded-[20px] p-6 hover:border-[#39D353]/30 transition-all shadow-premium"
            >
              {/* Tag and Date */}
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTagColor(update.tag)}`}>
                  {update.tag}
                </span>
                <span className="text-sm text-gray-500">{update.date}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3">
                {update.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-4">
                {update.description}
              </p>

              {/* Read More Link */}
              <button className="flex items-center gap-1 text-sm font-medium text-[#39D353] hover:gap-2 transition-all">
                Read More
                <ChevronRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredUpdates.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-500">No updates in this category yet.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
