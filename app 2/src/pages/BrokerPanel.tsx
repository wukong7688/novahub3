import { useState } from 'react';
import { TrendingUp, TrendingDown, Users, Droplets, BarChart3, Activity, ArrowUpRight, Clock } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const priceData = [
  { t: '00:00', p: 1.02 }, { t: '04:00', p: 1.05 }, { t: '08:00', p: 1.03 },
  { t: '12:00', p: 1.08 }, { t: '16:00', p: 1.12 }, { t: '20:00', p: 1.15 },
  { t: '00:00', p: 1.18 }, { t: '04:00', p: 1.14 }, { t: '08:00', p: 1.20 },
  { t: '12:00', p: 1.25 }, { t: '16:00', p: 1.22 }, { t: '20:00', p: 1.28 },
];

const volData = [
  { d: 'Mon', v: 120 }, { d: 'Tue', v: 180 }, { d: 'Wed', v: 150 },
  { d: 'Thu', v: 220 }, { d: 'Fri', v: 280 }, { d: 'Sat', v: 200 }, { d: 'Sun', v: 170 },
];

const pie = [
  { name: 'Trading Fees', v: 45, c: '#FF6600' },
  { name: 'LP Rewards', v: 30, c: '#FF8533' },
  { name: 'RWA Dividends', v: 25, c: '#FFAA66' },
];

const assets = [
  { sym: 'RWA-Gold', p: 128.50, liq: '$3.04M', vol: '$520K', hold: 1240, ch: 2.4 },
  { sym: 'RWA-Oil', p: 85.20, liq: '$11.02M', vol: '$1.2M', hold: 3420, ch: -1.2 },
  { sym: 'RWA-REIT', p: 45.80, liq: '$40.52M', vol: '$3.8M', hold: 8900, ch: 5.1 },
  { sym: 'RWA-Carbon', p: 12.35, liq: '$859K', vol: '$180K', hold: 560, ch: 8.7 },
  { sym: 'RWA-Tech', p: 256.00, liq: '$5.95K', vol: '$45K', hold: 210, ch: -3.5 },
];

const trades = [
  { ty: 'Buy', sym: 'RWA-Gold', amt: '150.00', pr: '$128.50', tm: '2m ago' },
  { ty: 'Sell', sym: 'RWA-Oil', amt: '500.00', pr: '$85.20', tm: '5m ago' },
  { ty: 'Buy', sym: 'RWA-REIT', amt: '1000.00', pr: '$45.80', tm: '8m ago' },
  { ty: 'Buy', sym: 'RWA-Carbon', amt: '250.00', pr: '$12.35', tm: '12m ago' },
  { ty: 'Sell', sym: 'RWA-Gold', amt: '75.00', pr: '$128.50', tm: '15m ago' },
];

export default function BrokerPanel() {
  const { theme } = useTheme();
  const [range, setRange] = useState<'7d' | '30d'>('7d');

  const isDark = theme === 'dark';
  const gridColor = isDark ? '#1E1E24' : '#E5E5E8';
  const axisColor = isDark ? '#2A2A30' : '#D0D0D5';
  const ttBg = isDark ? '#141419' : '#FFFFFF';
  const ttBorder = isDark ? '#1E1E24' : '#E5E5E8';
  const ttStyle = { background: ttBg, border: `1px solid ${ttBorder}`, borderRadius: 6, fontSize: 11, color: isDark ? '#fff' : '#111' };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 min-h-screen">
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-1">
          <Activity className="w-3.5 h-3.5 text-[#FF6600]" />
          <span className="text-[11px] font-medium text-[#FF6600] uppercase tracking-wider">Broker Dashboard</span>
        </div>
        <h1 className="font-mono text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Economic Panel</h1>
        <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>Real-time data and analytics for RWA assets</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-5">
        {[
          { label: 'RWA Issued', val: '13', sub: '+2 this month', icon: BarChart3 },
          { label: 'Total Liquidity', val: '$55.72M', sub: '+5.3% this week', icon: Droplets },
          { label: `Volume (${range})`, val: '$12.8M', sub: '+12.7% vs last', icon: TrendingUp },
          { label: 'Active Traders', val: '1,847', sub: '+89 new today', icon: Users },
        ].map(({ label, val, sub, icon: Icon }) => (
          <div key={label} className="card p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="stat-label">{label}</span>
              <Icon className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
            </div>
            <p className="stat-value">{val}</p>
            <p className="text-[11px] text-[#16A34A] mt-0.5 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> {sub}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-5">
        <div className="card p-4 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>RWA Price Trend</h3>
            <div className="flex gap-0.5">
              {(['7d', '30d'] as const).map((r) => (
                <button key={r} onClick={() => setRange(r)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium transition-all ${range === r ? 'bg-[#FF6600] text-white' : ''}`}
                  style={range === r ? {} : { color: 'var(--text-muted)' }}>
                  {r === '7d' ? '7D' : '30D'}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={priceData}>
              <defs>
                <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF6600" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#FF6600" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="t" stroke={axisColor} fontSize={10} tickLine={false} />
              <YAxis stroke={axisColor} fontSize={10} tickLine={false} domain={['dataMin - 0.05', 'dataMax + 0.05']} />
              <Tooltip contentStyle={ttStyle} itemStyle={{ color: '#FF6600', fontSize: 11 }} />
              <Area type="monotone" dataKey="p" stroke="#FF6600" fill="url(#pg)" strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-4">
          <h3 className="text-[13px] font-medium mb-3" style={{ color: 'var(--text-primary)' }}>Weekly Volume</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={volData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="d" stroke={axisColor} fontSize={10} tickLine={false} />
              <YAxis stroke={axisColor} fontSize={10} tickLine={false} />
              <Tooltip contentStyle={ttStyle} itemStyle={{ color: '#FF6600', fontSize: 11 }} />
              <Bar dataKey="v" fill="#FF6600" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Assets Table */}
      <div className="card p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>RWA Assets</h3>
          <button className="text-[11px] text-[#FF6600] hover:text-[#FF8533]">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Asset</th><th className="text-right">Price</th><th className="text-right hidden sm:table-cell">Liquidity</th>
                <th className="text-right hidden md:table-cell">24h Vol</th><th className="text-right hidden lg:table-cell">Holders</th><th className="text-right">24h</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((a) => (
                <tr key={a.sym}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#FF6600]/10 flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-[#FF6600]">{a.sym.split('-')[1][0]}</span>
                      </div>
                      <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{a.sym}</span>
                    </div>
                  </td>
                  <td className="text-right font-mono text-[13px]" style={{ color: 'var(--text-primary)' }}>${a.p.toFixed(2)}</td>
                  <td className="text-right font-mono text-[13px] hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>{a.liq}</td>
                  <td className="text-right font-mono text-[13px] hidden md:table-cell" style={{ color: 'var(--text-secondary)' }}>{a.vol}</td>
                  <td className="text-right font-mono text-[13px] hidden lg:table-cell" style={{ color: 'var(--text-secondary)' }}>{a.hold.toLocaleString()}</td>
                  <td className={`text-right font-mono text-[13px] ${a.ch >= 0 ? 'text-up' : 'text-down'}`}>
                    <span className="flex items-center justify-end gap-0.5">
                      {a.ch >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {a.ch >= 0 ? '+' : ''}{a.ch}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="card p-4 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>Recent Trades</h3>
            <div className="flex items-center gap-1 text-[10px]" style={{ color: 'var(--text-muted)' }}>
              <Clock className="w-3 h-3" /> Live
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Type</th><th>Asset</th><th className="text-right">Amount</th><th className="text-right hidden sm:table-cell">Price</th><th className="text-right">Time</th></tr>
              </thead>
              <tbody>
                {trades.map((t, i) => (
                  <tr key={i}>
                    <td>
                      <span className={`inline-flex px-1.5 py-0.5 rounded text-[11px] font-semibold ${t.ty === 'Buy' ? 'bg-[#16A34A]/10 text-[#16A34A]' : 'bg-[#DC2626]/10 text-[#DC2626]'}`}>{t.ty}</span>
                    </td>
                    <td className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{t.sym}</td>
                    <td className="text-right font-mono text-[13px]" style={{ color: 'var(--text-secondary)' }}>{t.amt}</td>
                    <td className="text-right font-mono text-[13px] hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>{t.pr}</td>
                    <td className="text-right text-[11px]" style={{ color: 'var(--text-muted)' }}>{t.tm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-4">
          <h3 className="text-[13px] font-medium mb-3" style={{ color: 'var(--text-primary)' }}>Revenue Sources</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pie} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="v">
                {pie.map((d, i) => <Cell key={i} fill={d.c} />)}
              </Pie>
              <Tooltip contentStyle={ttStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {pie.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-sm" style={{ background: d.c }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{d.name}</span>
                </div>
                <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{d.v}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
