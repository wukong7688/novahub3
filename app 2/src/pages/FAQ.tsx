import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface Item { q: string; a: string; }
interface Cat { title: string; items: Item[]; }

const data: Cat[] = [
  {
    title: '1. Project Basics',
    items: [
      { q: '1. What is NovaHub?', a: 'NovaHub is a profit-oriented RWA one-stop issuance, circulation, and application protocol. It helps real businesses put their profits on-chain, minting them into tradable, circulating, and sustainable market-making RWA tokens.' },
      { q: '2. How to understand NovaHub in one sentence?', a: 'NovaHub = Business Profit On-Chain + Automatic Market-Making + RWA Tokenization. Businesses use real profits to give tokens value, and tokens automatically circulate and trade on-chain.' },
      { q: '3. What problem does NovaHub solve?', a: 'It solves the problems of high barriers, poor liquidity, and difficult participation in traditional RWA issuance. Businesses can issue profit-backed RWA at low cost, and users can participate in profit-sharing with small amounts.' },
      { q: '4. What track does NovaHub belong to?', a: 'RWA (Real World Assets) track, belonging to the emerging field combining DeFi with real-world assets.' },
      { q: '5. How is NovaHub different from traditional RWA?', a: 'Traditional RWA is mostly heavy-asset collateral type (real estate, bonds) with high barriers and poor liquidity. NovaHub focuses on business operation and profit-type RWA, lowering issuance barriers through the Broker mechanism and providing automatic market-making to ensure liquidity.' },
    ],
  },
  {
    title: '2. Core Mechanism',
    items: [
      { q: '6. What is NovaHub\'s core logic?', a: 'Business Entry -> Profit Audit -> RWA Token Issuance -> Automatic Market-Making -> User Trading/Holding -> Business Profit Distribution.' },
      { q: '7. What do "issuance, circulation, and application" mean?', a: 'Issuance: Businesses issue RWA tokens after review; Circulation: Tokens trade freely on DEX with automatic market-making; Application: Tokens can be used for governance, staking, spending discounts, etc.' },
      { q: '8. What is profit-type RWA?', a: 'RWA tokens backed by real business operating profits. Token value is linked to actual revenue, and businesses distribute profits to token holders.' },
      { q: '9. What is operation-type RWA?', a: 'RWA backed by business operating rights. Holders enjoy dividends or rights from business operations, such as store revenue sharing, membership benefits, etc.' },
      { q: '10. Why is NovaHub not an ordinary token issuance platform?', a: 'Ordinary platforms only issue tokens without guaranteeing liquidity or value. NovaHub provides full solutions from issuance to circulation to application, with automatic market-making.' },
    ],
  },
  {
    title: '3. Broker Mechanism',
    items: [
      { q: '11. What is a Broker?', a: 'A Broker is an entity authorized by the platform to provide entry, audit, and RWA issuance services for businesses.' },
      { q: '12. Why does NovaHub need Brokers?', a: 'To ensure RWA authenticity and compliance. Brokers act as intermediaries, conducting due diligence on businesses.' },
      { q: '13. What pain points does the Broker mechanism solve?', a: 'Solves information asymmetry - businesses don\'t understand on-chain issuance, users don\'t know how to audit business qualifications.' },
      { q: '14. How do Brokers make money?', a: 'Through entry service fees for businesses and a share of RWA token trading fees.' },
    ],
  },
  {
    title: '4. User Participation',
    items: [
      { q: '15. How do ordinary users participate in NovaHub?', a: 'Connect Wallet -> Browse RWA Projects -> Buy Tokens -> Optionally stake LP to earn yield.' },
      { q: '16. Why should users participate in NovaHub?', a: 'Low-barrier participation in real business profit-sharing, enjoying revenue growth, with freely tradable tokens.' },
      { q: '17. What can RWA tokens be used for?', a: 'Trading, staking, governance, profit distribution, real-world consumption scenarios.' },
      { q: '18. Are users corporate shareholders?', a: 'No. RWA token holders enjoy profit distribution rights, not equity. Does not affect corporate ownership structure.' },
      { q: '19. Where do user returns come from?', a: 'Business profit distribution, token price appreciation, and LP staking yield.' },
    ],
  },
  {
    title: '5. Market-Making & Price',
    items: [
      { q: '20. What backs token prices?', a: 'Real business operating profits. Higher profits mean more stable token value.' },
      { q: '21. What is automatic profit market-making?', a: 'When users trade RWA tokens, the system automatically uses a portion of fees to buy and lock tokens, creating continuous buy pressure.' },
      { q: '22. How is NovaHub different from Meme coins?', a: 'Meme coins have no real value backing. NovaHub RWA tokens have real business profit support, making prices more stable.' },
      { q: '23. Why do RWA tokens have continuous buy pressure?', a: 'Automatic market-making + business profit buybacks + user demand growth, three factors combined.' },
      { q: '24. Will token prices keep rising?', a: 'Not always. Token prices fluctuate with the market, but profit support ensures long-term value floor.' },
      { q: '25. Can RWA tokens go to zero?', a: 'Normally no, because real business profits provide support. But if business fails or defaults, token value may drop significantly.' },
    ],
  },
  {
    title: '6. Business Participation',
    items: [
      { q: '26. Why should businesses join NovaHub?', a: 'Low-cost funding, brand exposure, user base expansion, asset liquidity.' },
      { q: '27. What do businesses get from NovaHub?', a: 'On-chain financing channel, global user reach, automatic market-making liquidity, transparent profit distribution.' },
      { q: '28. Does NovaHub help businesses raise funds?', a: 'Not traditional fundraising. It helps businesses tokenize future profits for circulation, letting users participate in growth.' },
      { q: '29. What conditions do businesses need?', a: 'Real business operations, auditable profits, compliant operations, and Broker review approval.' },
    ],
  },
  {
    title: '7. Risk & Safety',
    items: [
      { q: '30. What are the risks of participating in NovaHub?', a: 'Business operation risk, market fluctuation risk, smart contract risk, liquidity risk.' },
      { q: '31. What should users check before participating?', a: 'Business background, profit data, Broker qualifications, token economic model, lock-up status.' },
      { q: '32. What to note about LP staking and redemption?', a: 'Watch for impermanent loss, redemption fees, and unstaking time windows.' },
      { q: '33. What is spending mining?', a: 'Users get RWA token rewards when spending at partner merchants, effectively "earning while spending".' },
      { q: '34. Is NovaHub a principal-guaranteed project?', a: 'No. All investments carry risk, RWA token prices fluctuate and losses are possible.' },
      { q: '35. What type of users is NovaHub suitable for?', a: 'Users who understand DeFi and RWA, seek real profit sharing, and can accept medium-high risk.' },
    ],
  },
  {
    title: '8. Simple User Guide',
    items: [
      { q: '36. Explain NovaHub in plain language?', a: 'Businesses turn their earning power into tokens, and buying tokens equals participating in business dividends.' },
      { q: '37. What is NovaHub\'s biggest innovation?', a: 'Allowing ordinary users to participate in business profit sharing without traditional financial barriers.' },
      { q: '38. What is NovaHub\'s biggest differentiation?', a: 'Profit-type RWA + automatic market-making + Broker review, triple guarantee on token value.' },
      { q: '39. What is the biggest difference from traditional projects?', a: 'Traditional projects sell concepts, NovaHub sells real profits. Every token has real business and revenue behind it.' },
      { q: '40. Best one-sentence pitch to users?', a: '"Buy business profits, never been this simple."' },
    ],
  },
];

function Accordion({ item, open, onToggle }: { item: Item; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b last:border-0" style={{ borderColor: 'var(--border)' }}>
      <button onClick={onToggle} className="w-full flex items-center justify-between py-3.5 text-left">
        <span className="text-[13px] pr-4" style={{ color: 'var(--text-primary)' }}>{item.q}</span>
        <ChevronDown className={`shrink-0 w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} style={{ color: 'var(--text-muted)' }} />
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? 'max-h-48 pb-3' : 'max-h-0'}`}>
        <p className="text-[12px] leading-relaxed pr-8" style={{ color: 'var(--text-secondary)' }}>{item.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const toggle = (key: string) => setOpen(p => ({ ...p, [key]: !p[key] }));

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 min-h-screen">
      <div className="mb-6">
        <h1 className="font-mono text-xl font-bold" style={{ color: 'var(--text-primary)' }}>FAQ</h1>
        <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>Frequently asked questions about NovaHub</p>
      </div>

      <div className="space-y-4">
        {data.map((cat, ci) => (
          <div key={ci} className="card p-4">
            <h2 className="text-[13px] font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{cat.title}</h2>
            {cat.items.map((item, ii) => {
              const key = `${ci}-${ii}`;
              return <Accordion key={key} item={item} open={!!open[key]} onToggle={() => toggle(key)} />;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
