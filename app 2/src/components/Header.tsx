import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Wallet, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

const navItems = [
  { label: 'Swap', path: '/swap' },
  { label: 'Favorites', path: '/favorites' },
  { label: 'Pool', path: '/pool' },
  { label: 'Brokers', path: '/brokers' },
  { label: 'Panel', path: '/broker-panel' },
  { label: 'FAQ', path: '/faq' },
];

export default function Header() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b"
        style={{ background: 'var(--header-bg)', borderColor: 'var(--border)', height: 56 }}
      >
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/swap" className="flex items-center shrink-0">
            <img src="/assets/logo-main.png" alt="NovaHub" className="h-6 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="px-4 py-4 text-[13px] font-medium transition-colors"
                style={{
                  color: location.pathname === item.path ? '#FF6600' : 'var(--text-muted)',
                  borderBottom: location.pathname === item.path ? '2px solid #FF6600' : '2px solid transparent',
                  marginBottom: '-1px',
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-8 h-8 rounded transition-colors"
              style={{ color: 'var(--text-muted)' }}
              title={theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              className="flex items-center gap-1.5 text-[13px] transition-colors"
              style={{ color: 'var(--text-muted)' }}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>EN</span>
            </button>

            <button className="btn-primary h-8 px-4 text-[13px]">
              <Wallet className="w-3.5 h-3.5" />
              Connect
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-8 h-8 rounded"
              style={{ color: 'var(--text-muted)' }}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button className="text-white p-1" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0" style={{ background: 'var(--overlay)' }} onClick={() => setMobileOpen(false)} />
          <div
            className="absolute top-14 left-0 right-0 border-b"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className="flex items-center px-5 py-3.5 text-[14px] font-medium border-b"
                style={{
                  color: location.pathname === item.path ? '#FF6600' : 'var(--text-secondary)',
                  borderColor: 'var(--border)',
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="p-4">
              <button className="btn-primary w-full">
                <Wallet className="w-4 h-4" />
                Connect Wallet
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
