import { Tier } from '@/store/useAppStore';
import { Shield, Star, Crown, Gem, Sparkles } from 'lucide-react';

const tierConfig: Record<Tier, { icon: React.ElementType; gradient: string; glow: string }> = {
  Beginner: { icon: Shield, gradient: 'from-slate-400 to-slate-500', glow: '' },
  Bronze: { icon: Star, gradient: 'from-amber-700 to-amber-500', glow: 'shadow-amber-500/30' },
  Silver: { icon: Sparkles, gradient: 'from-slate-300 to-slate-100', glow: 'shadow-slate-300/30' },
  Gold: { icon: Crown, gradient: 'from-yellow-400 to-amber-300', glow: 'shadow-yellow-400/30' },
  Diamond: { icon: Gem, gradient: 'from-cyan-400 to-blue-500', glow: 'shadow-cyan-400/30' },
};

interface TierBadgeProps {
  tier: Tier;
  size?: 'sm' | 'md' | 'lg';
}

const TierBadge = ({ tier, size = 'md' }: TierBadgeProps) => {
  const config = tierConfig[tier];
  const Icon = config.icon;
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-3 py-1 text-sm gap-1.5',
    lg: 'px-4 py-1.5 text-base gap-2',
  };
  const iconSizes = { sm: 12, md: 14, lg: 18 };

  return (
    <div className={`inline-flex items-center rounded-full bg-gradient-to-r ${config.gradient} ${config.glow} shadow-lg font-heading font-semibold text-background ${sizeClasses[size]}`}>
      <Icon size={iconSizes[size]} />
      {tier}
    </div>
  );
};

export default TierBadge;
