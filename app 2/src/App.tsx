import { Routes, Route, Navigate } from 'react-router-dom';
import Header from '@/components/Header';
import MobileNav from '@/components/MobileNav';
import Footer from '@/components/Footer';
import Swap from '@/pages/Swap';
import Favorites from '@/pages/Favorites';
import Pool from '@/pages/Pool';
import Brokers from '@/pages/Brokers';
import BrokerPanel from '@/pages/BrokerPanel';
import FAQ from '@/pages/FAQ';

export default function App() {
  return (
    <div
      className="min-h-screen selection:bg-[#FF6600]/30"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <Header />

      <main className="relative pt-14 pb-16 md:pb-0">
        <Routes>
          <Route path="/" element={<Navigate to="/swap" replace />} />
          <Route path="/swap" element={<Swap />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/pool" element={<Pool />} />
          <Route path="/brokers" element={<Brokers />} />
          <Route path="/broker-panel" element={<BrokerPanel />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
