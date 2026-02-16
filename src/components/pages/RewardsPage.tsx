import { motion } from 'motion/react';
import { PageType } from '../../App';
import { Trophy, Gift, Star, Award } from 'lucide-react';
import { Button } from '../ui/button';
import { useState } from 'react';

interface RewardsPageProps {
  onNavigate: (page: PageType) => void;
}

export function RewardsPage({ onNavigate }: RewardsPageProps) {
  const [isSpinning, setIsSpinning] = useState(false);

  const prizes = [
    { name: '$500 Credit', color: '#39D353' },
    { name: '$100 Credit', color: '#f59e0b' },
    { name: 'Free Project', color: '#ef4444' },
    { name: '$250 Credit', color: '#8b5cf6' },
    { name: '$50 Credit', color: '#06b6d4' },
    { name: 'Premium Boost', color: '#ec4899' },
  ];

  const winners = [
    { name: 'Sarah M.', prize: '$500 Credit', date: 'Feb 10, 2026' },
    { name: 'James K.', prize: 'Free Project', date: 'Feb 3, 2026' },
    { name: 'Emily R.', prize: '$250 Credit', date: 'Jan 27, 2026' },
    { name: 'Michael T.', prize: '$100 Credit', date: 'Jan 20, 2026' },
  ];

  const rewards = [
    { icon: Gift, title: '10% Off Coupon', points: 500 },
    { icon: Star, title: 'Premium Support', points: 1000 },
    { icon: Award, title: 'Featured Badge', points: 1500 },
    { icon: Trophy, title: 'Priority Processing', points: 2000 },
  ];

  const handleSpin = () => {
    setIsSpinning(true);
    setTimeout(() => setIsSpinning(false), 3000);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-[#39D353]">Rewards</span> & Prizes
          </h1>
          <p className="text-xl text-gray-300">
            Earn rewards and enter our weekly prize draw
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Prize Wheel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Weekly Prize Wheel</h3>
            
            <div className="relative mb-8">
              <div className={`w-80 h-80 mx-auto rounded-full border-4 border-[#39D353] relative overflow-hidden ${
                isSpinning ? 'animate-spin' : ''
              }`} style={{ animationDuration: isSpinning ? '3s' : '0s' }}>
                {prizes.map((prize, index) => (
                  <div
                    key={index}
                    className="absolute w-full h-full"
                    style={{
                      transform: `rotate(${index * 60}deg)`,
                      clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%)',
                      backgroundColor: prize.color,
                    }}
                  >
                    <div className="absolute top-8 right-8 text-white font-bold text-sm -rotate-30">
                      {prize.name}
                    </div>
                  </div>
                ))}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-[#0B0D10] rounded-full border-4 border-white"></div>
                </div>
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-0 h-0 border-l-8 border-r-8 border-t-12 border-l-transparent border-r-transparent border-t-white z-10"></div>
            </div>

            <Button
              onClick={handleSpin}
              disabled={isSpinning}
              className="w-full bg-[#39D353] hover:bg-[#2ec248] text-black font-bold py-6 rounded-xl disabled:opacity-50"
            >
              {isSpinning ? 'Spinning...' : 'Spin the Wheel!'}
            </Button>
            <p className="text-center text-sm text-gray-400 mt-4">
              1 spin available per week
            </p>
          </motion.div>

          {/* Winner Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Recent Winners</h3>
            
            <div className="space-y-4">
              {winners.map((winner, index) => (
                <div
                  key={index}
                  className="bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4 flex items-center justify-between hover:border-[#39D353]/50 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full"></div>
                    <div>
                      <p className="text-white font-semibold">{winner.name}</p>
                      <p className="text-sm text-gray-400">{winner.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Trophy className="h-5 w-5 text-[#39D353] mb-1 ml-auto" />
                    <p className="text-sm font-medium text-[#39D353]">{winner.prize}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-[#39D353]/10 border border-[#39D353]/30 rounded-xl p-4">
              <p className="text-center text-white font-medium">
                Next draw in 3 days
              </p>
            </div>
          </motion.div>
        </div>

        {/* Claimable Rewards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6">Claim Rewards</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {rewards.map((reward, index) => {
              const Icon = reward.icon;
              return (
                <div
                  key={index}
                  className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6 hover:border-[#39D353]/50 transition-all"
                >
                  <div className="w-16 h-16 bg-[#39D353]/20 rounded-2xl flex items-center justify-center mb-4">
                    <Icon className="h-8 w-8 text-[#39D353]" />
                  </div>
                  <h4 className="text-white font-bold mb-2">{reward.title}</h4>
                  <p className="text-sm text-gray-400 mb-4">{reward.points} points</p>
                  <Button className="w-full bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl">
                    Claim
                  </Button>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
