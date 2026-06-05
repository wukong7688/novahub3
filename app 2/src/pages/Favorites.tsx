import { useState } from 'react';
import { Search, Star } from 'lucide-react';

const tokens = [
  { symbol: 'RWA-GOLD', name: 'RWA Gold', price: 128.50, change: 2.4, volume: '$520K', liquidity: '$3.04M', icon: 'G' },
  { symbol: 'RWA-OIL', name: 'RWA Oil', price: 85.20, change: -1.2, volume: '$1.2M', liquidity: '$11.02M', icon: 'O' },
  { symbol: 'RWA-REIT', name: 'RWA Real Estate', price: 45.80, change: 5.1, volume: '$3.8M', liquidity: '$40.52M', icon: 'R' },
  { symbol: 'RWA-CARBON', name: 'RWA Carbon', price: 12.35, change: 8.7, volume: '$180K', liquidity: '$859K', icon: 'C' },
];

export default function Favorites() {
  const [search, setSearch] = useState('');
  const [connected, setConnected] = useState(false);

  const filtered = tokens.filter(t =>
    t.symbol.toLowerCase().includes(search.toLowerCase()) ||
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 min-h-screen">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[11px] font-medium text-[#FF6600] uppercase tracking-wider">Watchlist</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h1 className="font-mono text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Favorites</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
            <input type="text" placeholder="Search token" value={search} onChange={(e) => setSearch(e.target.value)}
              className="input pl-9 py-2 text-[13px] w-full sm:w-60" />
          </div>
        </div>
      </div>

      {!connected ? (
        <div className="card p-10 text-center">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
            <Star className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
          </div>
          <p className="text-[13px] mb-1" style={{ color: 'var(--text-secondary)' }}>Connect wallet to view favorites</p>
          <p className="text-[11px] mb-5" style={{ color: 'var(--text-muted)' }}>Save and track your preferred RWA tokens</p>
          <button onClick={() => setConnected(true)} className="btn-secondary text-[13px]">Connect Wallet</button>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Token</th><th className="text-right">Price</th><th className="text-right">24h</th><th className="text-right hidden sm:table-cell">Volume</th><th className="text-right hidden md:table-cell">Liquidity</th></tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.symbol}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-[#FF6600]/10 flex items-center justify-center shrink-0">
                          <span className="text-[11px] font-bold text-[#FF6600]">{t.icon}</span>
                        </div>
                        <div>
                          <p className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{t.symbol}</p>
                          <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{t.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-right font-mono text-[13px]" style={{ color: 'var(--text-primary)' }}>${t.price.toFixed(2)}</td>
                    <td className={`text-right font-mono text-[13px] ${t.change >= 0 ? 'text-up' : 'text-down'}`}>{t.change >= 0 ? '+' : ''}{t.change}%</td>
                    <td className="text-right font-mono text-[13px] hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>{t.volume}</td>
                    <td className="text-right font-mono text-[13px] hidden md:table-cell" style={{ color: 'var(--text-secondary)' }}>{t.liquidity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
