import { useState } from 'react';
import { Plus, Briefcase, TrendingUp } from 'lucide-react';

const pools = [
  { pair: 'USDT / RWA-GOLD', apr: 12.5, tvl: '$3.04M', vol: '$520K' },
  { pair: 'USDT / RWA-OIL', apr: 8.3, tvl: '$11.02M', vol: '$1.2M' },
  { pair: 'USDT / RWA-REIT', apr: 15.2, tvl: '$40.52M', vol: '$3.8M' },
  { pair: 'USDC / RWA-CARBON', apr: 22.1, tvl: '$859K', vol: '$180K' },
];

export default function Pool() {
  const [connected, setConnected] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-mono text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Liquidity Pools</h1>
          <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>Provide liquidity to earn trading fees</p>
        </div>
        <button className="btn-primary h-8 px-3 text-[12px]"><Plus className="w-3.5 h-3.5" /> Add</button>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="stat-label">Your Liquidity</span>
          <button className="text-[11px] text-[#FF6600] hover:text-[#FF8533]">Import Pool</button>
        </div>

        {!connected ? (
          <div className="card p-8 text-center">
            <div className="w-11 h-11 mx-auto mb-3 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
              <Briefcase className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
            </div>
            <p className="text-[12px] mb-0.5" style={{ color: 'var(--text-secondary)' }}>Connect wallet to view your liquidity</p>
            <p className="text-[11px] mb-4" style={{ color: 'var(--text-muted)' }}>Your LP positions will appear here</p>
            <button onClick={() => setConnected(true)} className="btn-secondary text-[12px] px-4 py-2">Connect Wallet</button>
          </div>
        ) : (
          <div className="card p-6 text-center">
            <p className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>No liquidity positions</p>
          </div>
        )}
      </div>

      <span className="stat-label mb-2 block">All Pools</span>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Pool</th><th className="text-right">APR</th><th className="text-right hidden sm:table-cell">TVL</th><th className="text-right hidden md:table-cell">Volume (24h)</th></tr>
            </thead>
            <tbody>
              {pools.map((p) => (
                <tr key={p.pair}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-1">
                        <div className="w-5 h-5 rounded-full bg-[#26A17B] flex items-center justify-center border-2 text-[8px] font-bold text-white" style={{ borderColor: 'var(--bg-card)' }}>U</div>
                        <div className="w-5 h-5 rounded-full bg-[#FF6600]/20 flex items-center justify-center border-2 text-[8px] font-bold text-[#FF6600]" style={{ borderColor: 'var(--bg-card)' }}>R</div>
                      </div>
                      <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{p.pair}</span>
                    </div>
                  </td>
                  <td className="text-right">
                    <span className="flex items-center justify-end gap-1 text-up text-[13px] font-medium">
                      <TrendingUp className="w-3 h-3" />{p.apr}%
                    </span>
                  </td>
                  <td className="text-right font-mono text-[13px] hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>{p.tvl}</td>
                  <td className="text-right font-mono text-[13px] hidden md:table-cell" style={{ color: 'var(--text-secondary)' }}>{p.vol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
