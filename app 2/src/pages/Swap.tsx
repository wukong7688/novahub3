import { useState } from 'react';
import { Settings, ChevronDown, ArrowDown, TrendingUp, Activity, Users } from 'lucide-react';
import LetterReveal from '@/components/LetterReveal';

const tokens = [
  { symbol: 'USDT', name: 'Tether USD', icon: 'https://cryptologos.cc/logos/tether-usdt-logo.png', price: 1.00 },
  { symbol: 'USDC', name: 'USD Coin', icon: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png', price: 1.00 },
  { symbol: 'ETH', name: 'Ethereum', icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png', price: 3482.15 },
  { symbol: 'WBTC', name: 'Wrapped Bitcoin', icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png', price: 67421.80 },
];

export default function Swap() {
  const [mode, setMode] = useState<'buy' | 'sell'>('buy');
  const [fromToken, setFromToken] = useState(tokens[0]);
  const [toToken, setToToken] = useState(tokens[2]);
  const [fromAmount, setFromAmount] = useState('');
  const [showFrom, setShowFrom] = useState(false);
  const [showTo, setShowTo] = useState(false);

  return (
    <div className="relative z-10">
      {/* Hero */}
      <section className="relative min-h-[calc(100vh-56px)] flex items-center overflow-hidden">
        {/* Video Background - no star overlay */}
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover" style={{ opacity: 0.5 }}>
            <source src="/assets/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 60%, var(--bg-primary) 100%)' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Hero Text */}
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-medium mb-5"
                style={{ background: 'rgba(255,102,0,0.10)', border: '1px solid rgba(255,102,0,0.20)', color: '#FF6600' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6600] animate-pulse" />
                Live Trading
              </div>
              <h1 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 tracking-tight"
                style={{ color: 'var(--text-primary)' }}>
                <LetterReveal text="Discover RWA" delay={0.3} />
                <br />
                <LetterReveal text="Assets on Nova" delay={0.8} className="text-[#FF6600]" />
              </h1>
              <p className="text-[13px] leading-relaxed mb-8 max-w-md" style={{ color: 'var(--text-secondary)' }}>
                The premier decentralized exchange for Real-World Assets. Trade, pool, and earn with profit-backed tokens secured by consensus.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: 'Total Volume', value: '$55.49M', Icon: TrendingUp },
                  { label: 'Pools', value: '13', Icon: Activity },
                  { label: 'Brokers', value: '14', Icon: Users },
                ].map(({ label, value, Icon }) => (
                  <div key={label} className="card px-4 py-3 flex items-center gap-3">
                    <Icon className="w-4 h-4 text-[#FF6600]" />
                    <div>
                      <p className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{label}</p>
                      <p className="font-mono text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Swap Card */}
            <div className="flex justify-center lg:justify-end animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-full max-w-[400px] card p-4">
                {/* Mode Toggle */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex p-0.5 rounded" style={{ background: 'var(--bg-input)' }}>
                    {(['buy', 'sell'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => setMode(m)}
                        className={`px-5 py-1.5 rounded text-[12px] font-semibold transition-all ${
                          mode === m ? 'bg-[#FF6600] text-white' : ''
                        }`}
                        style={mode === m ? {} : { color: 'var(--text-muted)' }}
                      >
                        {m.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  <button className="transition-colors p-1" style={{ color: 'var(--text-muted)' }}>
                    <Settings className="w-4 h-4" />
                  </button>
                </div>

                {/* From */}
                <div className="rounded-lg p-3 mb-2" style={{ background: 'var(--bg-input)' }}>
                  <div className="flex justify-between mb-2">
                    <span className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>Input</span>
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Balance: 0.00</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="text" inputMode="decimal" placeholder="0.0"
                      value={fromAmount} onChange={(e) => setFromAmount(e.target.value)}
                      className="flex-1 bg-transparent text-xl font-mono font-semibold outline-none"
                      style={{ color: 'var(--text-primary)' }}
                    />
                    <button onClick={() => setShowFrom(!showFrom)} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded transition-colors shrink-0"
                      style={{ background: 'var(--bg-card-hover)' }}>
                      <img src={fromToken.icon} alt="" className="w-5 h-5 rounded-full" />
                      <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{fromToken.symbol}</span>
                      <ChevronDown className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                    </button>
                  </div>
                  {showFrom && (
                    <div className="mt-2 border-t pt-2 space-y-0.5 max-h-36 overflow-y-auto scrollbar-thin" style={{ borderColor: 'var(--border)' }}>
                      {tokens.map((t) => (
                        <button key={t.symbol} onClick={() => { setFromToken(t); setShowFrom(false); }}
                          className="flex items-center gap-3 w-full px-2 py-2 rounded transition-colors hover:opacity-80">
                          <img src={t.icon} alt="" className="w-6 h-6 rounded-full" />
                          <div className="text-left">
                            <p className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{t.symbol}</p>
                            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{t.name}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Arrow */}
                <div className="flex justify-center -my-2.5 relative z-10">
                  <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: 'var(--bg-card-hover)', border: '1px solid var(--border)' }}>
                    <ArrowDown className="w-3.5 h-3.5 text-[#FF6600]" />
                  </div>
                </div>

                {/* To */}
                <div className="rounded-lg p-3 mb-4" style={{ background: 'var(--bg-input)' }}>
                  <div className="flex justify-between mb-2">
                    <span className="text-[11px] uppercase" style={{ color: 'var(--text-muted)' }}>Output</span>
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Balance: 0.00</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="text" placeholder="0.0" readOnly
                      className="flex-1 bg-transparent text-xl font-mono font-semibold outline-none"
                      style={{ color: 'var(--text-primary)' }} />
                    <button onClick={() => setShowTo(!showTo)} className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#FF6600] hover:bg-[#E55A00] transition-colors shrink-0">
                      <img src={toToken.icon} alt="" className="w-5 h-5 rounded-full" />
                      <span className="text-[13px] font-medium text-white">{toToken.symbol}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-white/70" />
                    </button>
                  </div>
                  {showTo && (
                    <div className="mt-2 border-t pt-2 space-y-0.5 max-h-36 overflow-y-auto scrollbar-thin" style={{ borderColor: 'var(--border)' }}>
                      {tokens.map((t) => (
                        <button key={t.symbol} onClick={() => { setToToken(t); setShowTo(false); }}
                          className="flex items-center gap-3 w-full px-2 py-2 rounded transition-colors hover:opacity-80">
                          <img src={t.icon} alt="" className="w-6 h-6 rounded-full" />
                          <div className="text-left">
                            <p className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{t.symbol}</p>
                            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{t.name}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Connect */}
                <button className="btn-primary w-full h-11 text-[14px] font-semibold">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="7" width="18" height="12" rx="2" />
                    <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                  </svg>
                  Connect Wallet
                </button>

                <p className="text-center text-[11px] mt-3" style={{ color: 'var(--text-muted)' }}>
                  1 {fromToken.symbol} &asymp; {(toToken.price / fromToken.price).toFixed(4)} {toToken.symbol}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
