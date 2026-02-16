import { motion } from 'motion/react';
import { PageType } from '../../App';
import { Heart, MessageCircle, Share2, Filter } from 'lucide-react';
import { Button } from '../ui/button';
import { useState } from 'react';

interface CommunityPageProps {
  onNavigate: (page: PageType) => void;
}

export function CommunityPage({ onNavigate }: CommunityPageProps) {
  const [showDMs, setShowDMs] = useState(false);

  const articles = [
    {
      author: 'Sarah Design Co.',
      time: '2h ago',
      title: 'Creating Memorable Brand Identities',
      excerpt: 'Learn the key principles behind designing brand identities that stand the test of time...',
      likes: 245,
      comments: 32,
      shares: 18,
    },
    {
      author: 'Tech Innovators',
      time: '5h ago',
      title: 'The Future of Product Design',
      excerpt: 'Exploring emerging trends in product design and what they mean for creators...',
      likes: 189,
      comments: 24,
      shares: 12,
    },
    {
      author: 'Creative Minds',
      time: '1d ago',
      title: 'Collaboration Tips for Freelancers',
      excerpt: 'Best practices for working effectively with clients and delivering exceptional results...',
      likes: 312,
      comments: 45,
      shares: 28,
    },
  ];

  const filters = ['All', 'Design', 'Development', 'Marketing', 'Business', 'Tips & Tricks'];

  if (showDMs) {
    onNavigate('dms');
    return null;
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="text-[#39D353]">Community</span>
            </h1>
            <p className="text-xl text-gray-300">
              Connect, learn, and grow with fellow creators
            </p>
          </div>

          <Button
            onClick={() => setShowDMs(true)}
            className="bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl"
          >
            Jump to DMs
          </Button>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1"
          >
            <div className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="h-5 w-5 text-[#39D353]" />
                <h3 className="text-lg font-bold text-white">Filters</h3>
              </div>

              <div className="space-y-2">
                {filters.map((filter, idx) => (
                  <button
                    key={idx}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                      idx === 0
                        ? 'bg-[#39D353] text-black font-semibold'
                        : 'text-gray-400 hover:bg-[#0B0D10] hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Article Feed */}
          <div className="md:col-span-3 space-y-6">
            {articles.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6 hover:border-[#39D353]/50 transition-all"
              >
                {/* Author Info */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full"></div>
                  <div>
                    <p className="text-white font-semibold">{article.author}</p>
                    <p className="text-sm text-gray-400">{article.time}</p>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-2">{article.title}</h3>
                <p className="text-gray-300 mb-4">{article.excerpt}</p>

                {/* Image Placeholder */}
                <div className="h-64 bg-[#0B0D10] border border-[#2a2d34] rounded-xl mb-4"></div>

                {/* Interaction Box */}
                <div className="flex items-center gap-6 pt-4 border-t border-[#2a2d34]">
                  <button className="flex items-center gap-2 text-gray-400 hover:text-[#39D353] transition-colors">
                    <Heart className="h-5 w-5" />
                    <span className="text-sm font-medium">{article.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-400 hover:text-[#39D353] transition-colors">
                    <MessageCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">{article.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-400 hover:text-[#39D353] transition-colors">
                    <Share2 className="h-5 w-5" />
                    <span className="text-sm font-medium">{article.shares}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
