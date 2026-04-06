import { useEffect, useState } from 'react';

interface CountdownTimerProps {
  targetTime: number;
  onComplete?: () => void;
  className?: string;
  variant?: 'default' | 'compact';
}

const CountdownTimer = ({ targetTime, onComplete, className = '', variant = 'default' }: CountdownTimerProps) => {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, targetTime - Date.now());
      setRemaining(diff);
      if (diff === 0) onComplete?.();
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetTime, onComplete]);

  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
  const days = Math.floor(hours / 24);
  const displayHours = hours % 24;

  if (variant === 'compact') {
    return (
      <span className={`font-heading font-semibold tabular-nums ${className}`}>
        {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    );
  }

  return (
    <div className={`flex gap-2 ${className}`}>
      {days > 0 && (
        <div className="flex flex-col items-center">
          <span className="text-xl font-heading font-bold tabular-nums">{days}</span>
          <span className="text-[10px] text-muted-foreground uppercase">Days</span>
        </div>
      )}
      <div className="flex flex-col items-center">
        <span className="text-xl font-heading font-bold tabular-nums">{String(displayHours).padStart(2, '0')}</span>
        <span className="text-[10px] text-muted-foreground uppercase">Hrs</span>
      </div>
      <span className="text-xl font-heading font-bold text-muted-foreground">:</span>
      <div className="flex flex-col items-center">
        <span className="text-xl font-heading font-bold tabular-nums">{String(minutes).padStart(2, '0')}</span>
        <span className="text-[10px] text-muted-foreground uppercase">Min</span>
      </div>
      <span className="text-xl font-heading font-bold text-muted-foreground">:</span>
      <div className="flex flex-col items-center">
        <span className="text-xl font-heading font-bold tabular-nums">{String(seconds).padStart(2, '0')}</span>
        <span className="text-[10px] text-muted-foreground uppercase">Sec</span>
      </div>
    </div>
  );
};

export default CountdownTimer;
