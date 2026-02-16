import { motion } from 'motion/react';
import { PageType } from '../../App';
import { ArrowRight, Star, Shield, CheckCircle2, Play, TrendingUp, Users, Package } from 'lucide-react';
import { Button } from '../ui/button';
import { useState, useEffect } from 'react';
import { VerifiedBadge } from '../VerifiedBadge';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  isVerified: boolean;
}

export function HomePage({ onNavigate, isVerified }: HomePageProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const processSteps = [
    { 
      number: '1', 
      label: 'Client submits project',
      icon: Package,
      description: 'Define scope, budget, and timeline'
    },
    { 
      number: '2', 
      label: 'Relevant creators notified',
      icon: Users,
      description: 'Matched by skills and availability'
    },
    { 
      number: '3', 
      label: 'Creators express interest',
      icon: TrendingUp,
      description: 'Proposals and portfolios reviewed'
    },
    { 
      number: '4', 
      label: 'Client selects creators',
      icon: CheckCircle2,
      description: 'Choose the perfect match'
    },
    { 
      number: '5', 
      label: 'Automated setup',
      icon: Shield,
      description: 'Meetings & milestones configured'
    },
    { 
      number: '6', 
      label: 'Production & tracking',
      icon: Package,
      description: 'Live updates through delivery'
    },
  ];

  const trustFeatures = [
    {
      icon: Shield,
      title: 'Identity Verification',
      description: 'Secure third-party document verification for all creators',
    },
    {
      icon: CheckCircle2,
      title: 'Verified Badges',
      description: 'Displayed on profiles, tasks, and all communications',
    },
    {
      icon: Package,
      title: 'Protected Workflow',
      description: 'Milestone-based approvals with manufacturing & courier tracking',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CEO, TechVentures',
      avatar: 'SC',
      rating: 5,
      text: 'The structured workflow and verified creators gave us complete confidence. Exceeded our expectations.',
      verified: true,
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Creative Director, BrandLab',
      avatar: 'MR',
      rating: 5,
      text: 'Professional platform with incredible talent. The transparency throughout the process is unmatched.',
      verified: true,
    },
    {
      name: 'Emily Lawson',
      role: 'Founder, DesignCo',
      avatar: 'EL',
      rating: 5,
      text: 'From concept to delivery, every step was seamless. This is how creative collaboration should work.',
      verified: true,
    },
  ];

  // Mobile version
  if (isMobile) {
    return (
      <div className="min-h-screen pt-16 pb-20 bg-[#0A0A0F]">
        <div className="px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-semibold text-white mb-4 tracking-tight">
              Empowering Creators to Bring Ideas to Life
            </h1>
            <p className="text-base text-[#71717A] mb-8 leading-relaxed">
              A structured platform connecting verified creators and clients from concept to delivery.
            </p>
            <div className="flex flex-col gap-3">
              <Button 
                onClick={() => onNavigate('submit-task')}
                className="w-full px-6 py-3 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold rounded-lg"
              >
                Start a Project
              </Button>
              <Button 
                onClick={() => onNavigate('creator-interest')}
                variant="outline"
                className="w-full px-6 py-3 glass border-white/10 text-white rounded-lg"
              >
                Explore Creators
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Desktop version
  return (
    <div className="min-h-screen pt-20 bg-[#0A0A0F]">
      {/* 1. CREATOR BANNER - Featured First */}
      <section className="relative overflow-hidden py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(57,211,83,0.03),transparent_50%)]"></div>
        
        <div className="relative max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-6xl font-semibold text-white mb-6 tracking-tight leading-[1.1]">
                Empowering Creators to Bring Ideas to Life.
              </h1>
              
              <p className="text-xl text-[#71717A] mb-10 leading-relaxed">
                A structured platform connecting verified creators and clients from concept to delivery.
              </p>

              <div className="flex items-center gap-4">
                <Button 
                  onClick={() => onNavigate('submit-task')}
                  className="px-6 py-3 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold rounded-lg transition-all"
                >
                  Start a Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  onClick={() => onNavigate('creator-interest')}
                  variant="outline"
                  className="px-6 py-3 glass border-white/10 text-white rounded-lg hover:bg-white/[0.06]"
                >
                  Explore Creators
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="glass rounded-2xl p-8 shadow-premium">
                {/* Green orb visual */}
                <div className="aspect-[4/3] bg-gradient-to-br from-white/[0.03] to-white/[0.01] rounded-xl flex items-center justify-center mb-6 border border-white/[0.06] relative overflow-hidden">
                  <div className="w-40 h-40 bg-gradient-to-br from-[#39D353]/20 to-[#39D353]/10 rounded-full"></div>
                </div>
                
                {/* Live Project Preview */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#71717A] tracking-wide">LIVE PROJECT</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#39D353] animate-pulse"></div>
                      <span className="text-xs text-[#39D353] font-medium">In Progress</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full flex items-center justify-center text-[#0A0A0F] text-xs font-semibold">
                        AR
                      </div>
                      <span className="text-sm font-medium text-white">Alex Rivera</span>
                      <VerifiedBadge size="sm" />
                    </div>
                    <p className="text-sm text-[#71717A]">Brand Identity Design</p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#71717A]">Progress</span>
                      <span className="text-xs font-medium text-white">68%</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '68%' }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="h-full bg-gradient-to-r from-[#39D353] to-[#2ec248]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT PROCESS SECTION */}
      <section className="py-24 relative border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
              How Aruconnect Works
            </h2>
            <p className="text-lg text-[#71717A] max-w-2xl mx-auto">
              A seamless process from concept to delivery
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl p-6 shadow-premium hover:bg-white/[0.04] transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#39D353]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-[#39D353]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-[#71717A]">STEP {step.number}</span>
                      </div>
                      <h3 className="text-base font-semibold text-white mb-1">{step.label}</h3>
                      <p className="text-sm text-[#71717A]">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TRUST & VERIFICATION SECTION */}
      <section className="py-24 relative border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
              Built on Trust and Transparency
            </h2>
            <p className="text-lg text-[#71717A] max-w-2xl mx-auto">
              Every interaction is verified and protected
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {trustFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl p-8 shadow-premium text-center hover:bg-white/[0.04] transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#39D353]/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-[#39D353]" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#71717A] leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CLIENT TESTIMONIAL SECTION */}
      <section className="py-24 relative border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
              Trusted by Our Clients
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-xl p-8 shadow-premium hover:bg-white/[0.04] transition-all"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#39D353] text-[#39D353]" />
                  ))}
                </div>
                <p className="text-white/90 mb-8 leading-relaxed text-base">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full flex items-center justify-center text-[#0A0A0F] font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-white text-sm">{testimonial.name}</p>
                      {testimonial.verified && <VerifiedBadge size="sm" />}
                    </div>
                    <p className="text-xs text-[#71717A]">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REWARDS SECTION */}
      <section className="py-24 relative border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
              Weekly Prize Draw
            </h2>
            <p className="text-lg text-[#71717A] max-w-2xl mx-auto">
              All verified accounts are automatically entered into our weekly prize draw.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-12 shadow-premium aspect-square flex items-center justify-center"
            >
              <div className="relative">
                <div className="w-64 h-64 rounded-full border-4 border-[#39D353]/20 flex items-center justify-center">
                  <div className="w-56 h-56 rounded-full border-4 border-[#39D353]/40 flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#39D353] to-[#2ec248] flex items-center justify-center shadow-premium">
                      <Play className="h-12 w-12 text-[#0A0A0F]" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="glass rounded-xl p-8 shadow-premium mb-6">
                <h3 className="text-lg font-semibold text-white mb-2">This Week's Prize</h3>
                <p className="text-[#71717A] mb-4">Premium Creator Toolkit</p>
                <div className="h-32 bg-gradient-to-br from-white/[0.03] to-white/[0.01] rounded-lg border border-white/[0.06]"></div>
              </div>
              <Button 
                onClick={() => onNavigate('rewards')}
                className="w-full px-6 py-3 glass border-white/10 text-white rounded-lg hover:bg-white/[0.06]"
              >
                View All Rewards
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative border-t border-white/[0.06]">
        <div className="max-w-2xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-semibold text-white mb-6 tracking-tight">
              Ready to get started?
            </h2>
            <p className="text-lg text-[#71717A] mb-10">
              {isVerified 
                ? 'Start your next project today'
                : 'Join the verified creator-client ecosystem'
              }
            </p>
            <Button 
              onClick={() => onNavigate(isVerified ? 'submit-task' : 'signup')}
              className="px-8 py-4 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold rounded-lg text-base"
            >
              {isVerified ? 'Start a Project' : 'Sign Up Now'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}