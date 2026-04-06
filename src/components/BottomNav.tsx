import { NavLink, useLocation } from 'react-router-dom';
import { Home, ClipboardList, Trophy, Zap, User } from 'lucide-react';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/tasks', icon: ClipboardList, label: 'Tasks' },
  { to: '/leaderboard', icon: Trophy, label: 'Rank' },
  { to: '/auto-claim', icon: Zap, label: 'Auto' },
  { to: '/profile', icon: User, label: 'Profile' },
];

const BottomNav = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-border max-w-md mx-auto" aria-label="Main navigation">
      <div className="flex items-center justify-around px-2 py-2" style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom, 0px))' }}>
        {navItems.map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-current={active ? 'page' : undefined}
            >
              <div className={`p-1.5 rounded-xl transition-all duration-200 ${active ? 'gradient-primary glow-primary' : ''}`}>
                <Icon className={`w-5 h-5 transition-colors ${active ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
              </div>
              <span className={`text-[10px] font-medium transition-colors ${active ? 'text-foreground' : 'text-muted-foreground'}`}>
                {label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
