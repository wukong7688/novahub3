import { useState } from 'react';
import { Search, Shield, ExternalLink } from 'lucide-react';

const brokers = [
  { addr: '0x2f21....5d6a', rwa: 1, liq: '$5.95k', date: '2026-06-02', img: '/assets/broker-1.jpg' },
  { addr: '0xb689....b6a7', rwa: 0, liq: '--', date: '2026-05-29', img: '/assets/broker-2.jpg' },
  { addr: '0x1bb0....1268', rwa: 1, liq: '$1.12k', date: '2026-05-29', img: '/assets/broker-3.jpg' },
  { addr: '0xb76f....0dfd', rwa: 1, liq: '$3.04M', date: '2026-05-28', img: '/assets/broker-4.jpg' },
  { addr: '0x11bd....b749', rwa: 0, liq: '--', date: '2026-05-22', img: '/assets/broker-1.jpg' },
  { addr: '0x7913....b46e', rwa: 3, liq: '$859.67k', date: '2026-05-17', img: '/assets/broker-2.jpg' },
  { addr: '0xE7e9....8695', rwa: 0, liq: '--', date: '2026-04-23', img: '/assets/broker-3.jpg' },
  { addr: '0x4605....b4a8', rwa: 2, liq: '$40.52M', date: '2026-03-21', img: '/assets/broker-4.jpg' },
  { addr: '0x887a....81e8', rwa: 3, liq: '$253.33k', date: '2026-03-11', img: '/assets/broker-1.jpg' },
  { addr: '0xbe7e....dd0e', rwa: 0, liq: '--', date: '2026-03-11', img: '/assets/broker-2.jpg' },
  { addr: '0x648c....cd9c', rwa: 0, liq: '--', date: '2026-03-06', img: '/assets/broker-3.jpg' },
  { addr: '0x8d06....530b', rwa: 0, liq: '--', date: '2026-02-01', img: '/assets/broker-4.jpg' },
  { addr: '0x903e....7171', rwa: 2, liq: '$11.04M', date: '2026-01-14', img: '/assets/broker-1.jpg' },
  { addr: '0xbfbd....5440', rwa: 0, liq: '--', date: '2026-01-14', img: '/assets/broker-2.jpg' },
];

export default function Brokers() {
  const [search, setSearch] = useState('');
  const filtered = brokers.filter(b => b.addr.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 min-h-screen">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
          <span className="text-[11px] font-medium text-[#16A34A] uppercase tracking-wider">Active</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div>
            <h1 className="font-mono text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Brokers</h1>
            <p className="text-[12px] mt-0.5 max-w-lg" style={{ color: 'var(--text-muted)' }}>
              Entities authorized to issue Real-World Assets on NovaHub
            </p>
          </div>
          <div className="relative shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
            <input type="text" placeholder="Search address" value={search} onChange={(e) => setSearch(e.target.value)}
              className="input pl-9 py-2 text-[13px] w-full sm:w-56" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-5">
        {[
          { label: 'Brokers', value: '14', sub: 'VERIFIED', subC: 'text-[#16A34A]' },
          { label: 'RWA Issued', value: '13', sub: 'ASSETS', subC: '' },
          { label: 'Liquidity', value: '$55.72M', sub: 'USD', subC: '' },
        ].map(({ label, value, sub, subC }) => (
          <div key={label} className="card p-3">
            <p className="stat-label mb-1">{label}</p>
            <p className="font-mono text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              {value} <span className={`text-[10px] font-normal ${subC}`} style={subC ? {} : { color: 'var(--text-muted)' }}>{sub}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr><th>Broker</th><th className="text-center">RWA</th><th className="text-right">Liquidity</th><th className="text-right hidden sm:table-cell">Joined</th></tr>
            </thead>
            <tbody>
              {filtered.map((b, i) => (
                <tr key={b.addr + i}>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div className="relative shrink-0">
                        <img src={b.img} alt="" className="w-8 h-8 rounded-lg object-cover" />
                        <Shield className="absolute -top-0.5 -left-0.5 w-3 h-3 text-[#16A34A]" />
                      </div>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-mono text-[12px] truncate" style={{ color: 'var(--text-primary)' }}>{b.addr}</span>
                        <ExternalLink className="w-3 h-3 shrink-0 cursor-pointer" style={{ color: 'var(--text-muted)' }} />
                      </div>
                    </div>
                  </td>
                  <td className="text-center text-[13px]" style={{ color: 'var(--text-primary)' }}>{b.rwa}</td>
                  <td className="text-right font-mono text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{b.liq}</td>
                  <td className="text-right text-[12px] hidden sm:table-cell" style={{ color: 'var(--text-muted)' }}>{b.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="card p-8 text-center mt-4">
          <p className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>No brokers found</p>
        </div>
      )}
    </div>
  );
}
