import { Link, useLocation } from 'react-router-dom';
import { ArrowLeftRight, Star, Droplets, Users, BarChart3, HelpCircle } from 'lucide-react';

const items = [
  { label: 'Swap', path: '/swap', Icon: ArrowLeftRight },
  { label: 'Fav', path: '/favorites', Icon: Star },
  { label: 'Pool', path: '/pool', Icon: Droplets },
  { label: 'Brok', path: '/brokers', Icon: Users },
  { label: 'Panel', path: '/broker-panel', Icon: BarChart3 },
  { label: 'FAQ', path: '/faq', Icon: HelpCircle },
];

export default function MobileNav() {
  const location = useLocation();

  return (
    <nav className="mobile-nav">
      {items.map(({ label, path, Icon }) => (
        <Link
          key={path}
          to={path}
          className={`mobile-nav-item ${location.pathname === path ? 'active' : ''}`}
        >
          <Icon strokeWidth={1.5} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
