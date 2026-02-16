import { motion } from 'motion/react';
import { PageType } from '../../App';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

interface PlatformPageProps {
  onNavigate: (page: PageType) => void;
}

export function PlatformPage({ onNavigate }: PlatformPageProps) {
  const features = [
    {
      title: 'Submit Your Task',
      description: 'Share your project requirements and vision with our creator community',
      action: () => onNavigate('submit-task'),
    },
    {
      title: 'Browse Creators',
      description: 'Explore available tasks and apply with your unique creative expertise',
      action: () => onNavigate('creator-interest'),
    },
    {
      title: 'Track Projects',
      description: 'Monitor progress from initial design through manufacturing to delivery',
      action: () => onNavigate('project-dashboard'),
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            The <span className="text-[#39D353]">Platform</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to bring your creative projects to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-8 hover:border-[#39D353]/50 transition-all hover:shadow-lg hover:shadow-[#39D353]/20"
            >
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-300 mb-6">{feature.description}</p>
              <Button
                onClick={feature.action}
                className="w-full bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
