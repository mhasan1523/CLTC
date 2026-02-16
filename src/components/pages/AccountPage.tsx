import { motion } from 'motion/react';
import { PageType } from '../../App';
import { User, Briefcase, Heart, ThumbsDown, Ticket } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { useState } from 'react';

interface AccountPageProps {
  onNavigate: (page: PageType) => void;
}

export function AccountPage({ onNavigate }: AccountPageProps) {
  const [profileMode, setProfileMode] = useState<'personal' | 'business'>('personal');

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                My <span className="text-[#39D353]">Account</span>
              </h1>
              <p className="text-xl text-gray-300">
                Manage your profile and preferences
              </p>
            </div>

            {/* Profile Mode Toggle */}
            <div className="flex gap-2 bg-[#1a1d24] border border-[#2a2d34] rounded-xl p-1">
              <button
                onClick={() => setProfileMode('personal')}
                className={`px-6 py-3 rounded-lg transition-all ${
                  profileMode === 'personal'
                    ? 'bg-[#39D353] text-black font-semibold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <User className="h-4 w-4 inline mr-2" />
                Personal
              </button>
              <button
                onClick={() => setProfileMode('business')}
                className={`px-6 py-3 rounded-lg transition-all ${
                  profileMode === 'business'
                    ? 'bg-[#39D353] text-black font-semibold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Briefcase className="h-4 w-4 inline mr-2" />
                Business
              </button>
            </div>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-white font-semibold">Profile Completion</span>
            <span className="text-[#39D353] font-bold">75%</span>
          </div>
          <div className="w-full bg-[#0B0D10] rounded-full h-3">
            <div className="bg-[#39D353] h-3 rounded-full" style={{ width: '75%' }}></div>
          </div>
          <p className="text-sm text-gray-400 mt-2">
            Complete your profile to unlock all features
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Personal Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6">Personal Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Full Name</label>
                <Input
                  defaultValue="John Doe"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <Input
                  type="email"
                  defaultValue="john@example.com"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Phone</label>
                <Input
                  type="tel"
                  defaultValue="+1 (555) 123-4567"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Location</label>
                <Input
                  defaultValue="San Francisco, CA"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl"
                />
              </div>

              <Button className="w-full bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl">
                Save Changes
              </Button>
            </div>
          </motion.div>

          {/* Likes & Dislikes */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6">Preferences</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="h-5 w-5 text-[#39D353]" />
                  <label className="text-gray-300 font-medium">Likes</label>
                </div>
                <Textarea
                  placeholder="What styles or approaches do you prefer?"
                  rows={3}
                  className="bg-[#0B0D10] border-[#2a2d34] text-white placeholder:text-gray-500 rounded-xl resize-none"
                />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <ThumbsDown className="h-5 w-5 text-red-400" />
                  <label className="text-gray-300 font-medium">Dislikes</label>
                </div>
                <Textarea
                  placeholder="What should creators avoid?"
                  rows={3}
                  className="bg-[#0B0D10] border-[#2a2d34] text-white placeholder:text-gray-500 rounded-xl resize-none"
                />
              </div>

              <Button variant="outline" className="w-full border-[#2a2d34] text-white hover:bg-[#2a2d34] rounded-xl">
                Update Preferences
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Tickets Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Ticket className="h-6 w-6 text-[#39D353]" />
            <h3 className="text-xl font-bold text-white">Support Tickets</h3>
          </div>

          <div className="space-y-3">
            {[
              { id: '#1234', subject: 'Question about project timeline', status: 'Open', date: 'Feb 14, 2026' },
              { id: '#1189', subject: 'Payment inquiry', status: 'Closed', date: 'Feb 10, 2026' },
            ].map((ticket, idx) => (
              <div
                key={idx}
                className="bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4 flex items-center justify-between hover:border-[#39D353]/50 transition-all"
              >
                <div>
                  <p className="text-white font-semibold mb-1">{ticket.subject}</p>
                  <p className="text-sm text-gray-400">Ticket {ticket.id} • {ticket.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  ticket.status === 'Open'
                    ? 'bg-[#39D353]/20 text-[#39D353]'
                    : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {ticket.status}
                </span>
              </div>
            ))}
          </div>

          <Button variant="outline" className="w-full mt-4 border-[#2a2d34] text-white hover:bg-[#2a2d34] rounded-xl">
            Create New Ticket
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
