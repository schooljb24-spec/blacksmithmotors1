import React, { useState, useEffect, useRef } from 'react';
import LOGO_B64 from './logo';
import './App.css';

// ─── COLOUR TOKENS ───────────────────────────────────────────────────────────
const C = {
  ink:      '#08090c',
  surface:  '#0b0d10',
  card:     '#0f1217',
  card2:    '#141920',
  line:     '#1e2530',
  teal:     '#62a8a6',
  teal2:    '#42797c',
  tealDim:  'rgba(98,168,166,0.10)',
  tealGlow: 'rgba(98,168,166,0.06)',
  silver:   '#9aa3ad',
  silver2:  '#c8d0d8',
  text:     '#dde3ea',
  text2:    '#4a5563',
  border:   'rgba(255,255,255,0.05)',
  border2:  'rgba(255,255,255,0.09)',
  red:      '#e05c5c',
};

// ─── PAGES ───────────────────────────────────────────────────────────────────
const PAGES = ['home', 'team', 'portfolio', 'social', 'merch', 'more'];

// ─── SHARED ATOMS ────────────────────────────────────────────────────────────
function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-line" />
      {children}
    </div>
  );
}

function BigTitle({ children }) {
  return <h2 className="big-title">{children}</h2>;
}

function Desc({ children }) {
  return <p className="desc">{children}</p>;
}

function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

function Btn({ children, onClick, variant = 'ghost' }) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}

function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`fade-up ${visible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ─── TICKER ──────────────────────────────────────────────────────────────────
function Ticker() {
  const items = [
    'BM-R9 // National Qualifier 2026', 'Best Time // 1.161s', 'Mass // 52.4g',
    'CNC Tolerance // ±0.05mm', 'Iterations // V1–V9', 'CD // ≤0.28',
    'Surface Ra // <0.8μm', 'Score // 20/20', 'Improvement // 7.0%',
    'Engineered, Not Guessed',
  ];
  const doubled = [...items, ...items];
  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {doubled.map((t, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-dot" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── COUNTDOWN ───────────────────────────────────────────────────────────────
function Countdown() {
  const [t, setT] = useState({ d: '--', h: '--', m: '--', s: '--' });
  useEffect(() => {
    const target = new Date('2026-10-15T09:00:00');
    const tick = () => {
      const diff = target - Date.now();
      if (diff < 0) { setT({ d: '00', h: '00', m: '00', s: '00' }); return; }
      setT({
        d: String(Math.floor(diff / 86400000)).padStart(2, '0'),
        h: String(Math.floor(diff % 86400000 / 3600000)).padStart(2, '0'),
        m: String(Math.floor(diff % 3600000 / 60000)).padStart(2, '0'),
        s: String(Math.floor(diff % 60000 / 1000)).padStart(2, '0'),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="countdown-grid">
      {[['d', 'Days'], ['h', 'Hours'], ['m', 'Mins'], ['s', 'Secs']].map(([k, lbl]) => (
        <div key={k} className="cd-unit">
          <span className="cd-num">{t[k]}</span>
          <span className="cd-lbl">{lbl}</span>
        </div>
      ))}
    </div>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
function HomePage({ onNav }) {
  return (
    <div className="page home-page">
      <div className="hero-grid-bg" />
      <div className="orb orb1" /><div className="orb orb2" /><div className="orb orb3" />

      <div className="hero-content">
        <FadeUp delay={0}>
          <div className="hero-badge">
            <span className="badge-dot" />
            STEM Racing India · National Qualifier 2026
          </div>
        </FadeUp>

        <FadeUp delay={100}>
          <h1 className="hero-title">
            <span className="ht-black">BLACK</span>
            <span className="ht-smith">SMITH</span>
            <span className="ht-motors">MOTORS</span>
          </h1>
        </FadeUp>

        <FadeUp delay={200}>
          <p className="hero-sub">// Engineered, not guessed.<br />Nine iterations. One race. Zero compromises.</p>
        </FadeUp>

        <FadeUp delay={300}>
          <div className="hero-btns">
            <Btn variant="primary" onClick={() => onNav('portfolio')}>View Portfolio →</Btn>
            <Btn variant="ghost" onClick={() => onNav('team')}>Meet the Team</Btn>
          </div>
        </FadeUp>

        <FadeUp delay={400}>
          <div className="stat-strip">
            {[['BM-R9','Vehicle'],['9','Iterations'],['1.161s','Best Time'],['7.0%','Improvement'],['20/20','Score']].map(([v, l]) => (
              <div key={l} className="stat-cell">
                <span className="stat-val">{v}</span>
                <span className="stat-lbl">{l}</span>
              </div>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={500}>
          <div className="countdown-section">
            <Eyebrow>Race Day</Eyebrow>
            <h3 className="cd-title">Time Until <span style={{ color: C.teal }}>Qualifier</span></h3>
            <Countdown />
          </div>
        </FadeUp>
      </div>
    </div>
  );
}

// ─── TEAM PAGE ───────────────────────────────────────────────────────────────
const TEAM = [
  { init: '—', role: 'Team Principal', name: 'Name Surname', tags: ['Leadership', 'CAD', 'Strategy'], socials: ['in', 'tw'] },
  { init: '—', role: 'Chief Aerodynamicist', name: 'Name Surname', tags: ['CFD', 'Flow Testing', 'Analysis'], socials: ['in', 'ig'] },
  { init: '—', role: 'Manufacturing Lead', name: 'Name Surname', tags: ['CNC', 'Toolpaths', 'QC'], socials: ['in'] },
  { init: '—', role: 'Research Director', name: 'Name Surname', tags: ['Research', 'Data', 'Benchmarking'], socials: ['in', 'tw'] },
  { init: '—', role: 'Marketing & Brand', name: 'Name Surname', tags: ['Branding', 'Social', 'Design'], socials: ['ig', 'in'] },
  { init: '—', role: 'Finance Manager', name: 'Name Surname', tags: ['Finance', 'Sponsors', 'Logistics'], socials: ['in'] },
];

function TeamCard({ member, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <FadeUp delay={delay}>
      <div
        className={`team-card ${hov ? 'hov' : ''}`}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        <div className="team-card-bar" />
        <div className="team-avatar">{member.init}</div>
        <div className="team-role">{member.role}</div>
        <div className="team-name">{member.name}</div>
        <div className="team-bio">Bio placeholder — add your team member description, key achievements, and engineering focus here.</div>
        <div className="team-tags">{member.tags.map(t => <Tag key={t}>{t}</Tag>)}</div>
        <div className="team-socials">
          {member.socials.map(s => <a key={s} href="#/" className="social-chip">{s}</a>)}
        </div>
      </div>
    </FadeUp>
  );
}

function TeamPage() {
  return (
    <div className="page">
      <FadeUp><Eyebrow>The Crew</Eyebrow></FadeUp>
      <FadeUp delay={80}><BigTitle>Meet the <span style={{ color: C.teal }}>Team</span></BigTitle></FadeUp>
      <FadeUp delay={120}><Desc>Add your team bios, headshots, and social links here. Each card is fully customisable.</Desc></FadeUp>
      <div className="team-grid">
        {TEAM.map((m, i) => <TeamCard key={i} member={m} delay={i * 60} />)}
      </div>
    </div>
  );
}

// ─── PORTFOLIO PAGE ──────────────────────────────────────────────────────────
const PORTFOLIO = [
  { cat: 'design',    label: 'Design & Eng.', title: 'Design & Engineering Portfolio — BM-R9', desc: 'Full competition submission — 9 iterations, CFD, CNC manufacturing, testing results.', pages: '11 pages', format: 'DOCX + PPTX', badge: 'Main' },
  { cat: 'research',  label: 'Research',       title: 'R&D Report — Aerodynamic Benchmarking',  desc: 'Competitive analysis and low-Re aerodynamic findings across 3 competition years.',   pages: '8 pages',  format: 'PDF' },
  { cat: 'marketing', label: 'Marketing',      title: 'Sponsor Prospectus',                     desc: 'Tiers, exposure data, audience breakdown and partnership packages.',                pages: '16 pages', format: 'PDF' },
  { cat: 'finance',   label: 'Finance',        title: 'Budget & Expenditure Portfolio',          desc: 'Full budget breakdown, procurement records and sponsor ROI summary.',              pages: '6 pages',  format: 'XLSX + PDF' },
  { cat: 'design',    label: 'CAD Files',      title: 'BM-R9 CAD Archive — V1 to V9',           desc: 'All nine Fusion 360 iterations as STEP files. Fully parametric with GD&T.',       pages: '9 files',  format: 'STEP + F3D' },
  { cat: 'marketing', label: 'Brand',          title: 'Team Identity & Brand Guidelines',        desc: 'Colours, typography, logo usage rules and social media templates.',               pages: '22 pages', format: 'PDF' },
];

function PortCard({ item, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <FadeUp delay={delay}>
      <div className={`port-card ${hov ? 'hov' : ''}`} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
        <div className="port-thumb">
          <span className="port-glyph">◈</span>
          <div className="port-chip">{item.label}</div>
          {item.badge && <div className="port-badge">{item.badge}</div>}
        </div>
        <div className="port-body">
          <div className="port-name">{item.title}</div>
          <div className="port-desc">{item.desc}</div>
          <div className="port-meta"><span>{item.pages}</span><span>·</span><span>{item.format}</span><span style={{ color: C.teal }}>2026</span></div>
          <a href="#/" className="port-dl">↓ Download</a>
        </div>
      </div>
    </FadeUp>
  );
}

function PortfolioPage() {
  const cats = ['all', 'design', 'research', 'marketing', 'finance'];
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? PORTFOLIO : PORTFOLIO.filter(p => p.cat === filter);
  return (
    <div className="page">
      <FadeUp><Eyebrow>Our Work</Eyebrow></FadeUp>
      <FadeUp delay={80}><BigTitle><span style={{ color: C.teal }}>Portfolio</span> Archive</BigTitle></FadeUp>
      <FadeUp delay={120}><Desc>All documents, presentations and deliverables. Filter by category and download directly.</Desc></FadeUp>
      <FadeUp delay={160}>
        <div className="filter-bar">
          {cats.map(c => (
            <button key={c} className={`filter-btn ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
      </FadeUp>
      <div className="port-grid">
        {visible.map((p, i) => <PortCard key={p.title} item={p} delay={i * 60} />)}
      </div>
    </div>
  );
}

// ─── SOCIAL PAGE ─────────────────────────────────────────────────────────────
const SOCIALS = [
  { cls: 'ig', label: 'Instagram', handle: '@your.handle',  accent: '#c13584', count: '—', unit: 'Followers' },
  { cls: 'yt', label: 'YouTube',   handle: 'Channel Name',  accent: '#ff4444', count: '—', unit: 'Subscribers' },
  { cls: 'tw', label: 'Twitter/X', handle: '@your_handle',  accent: '#1da1f2', count: '—', unit: 'Followers' },
  { cls: 'li', label: 'LinkedIn',  handle: 'Company Page',  accent: '#0a66c2', count: '—', unit: 'Connections' },
];

const POST_LABELS = ['Car Reveal', 'Build Process', 'Data Drop', 'Race Day', 'Testing', 'The Team'];

function SocCard({ s }) {
  const [hov, setHov] = useState(false);
  return (
    <a href="#/" className={`soc-card ${hov ? 'hov' : ''}`} style={{ '--accent': s.accent }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <span className="soc-platform" style={{ color: s.accent }}>{s.label}</span>
      <span className="soc-handle">{s.handle}</span>
      <div className="soc-count">
        <strong>{s.count}</strong>
        {s.unit}
      </div>
    </a>
  );
}

function PostCell({ lbl }) {
  const [hov, setHov] = useState(false);
  return (
    <div className={`post-cell ${hov ? 'hov' : ''}`}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <span className="post-cell-label">{lbl}</span>
    </div>
  );
}

function SocialPage() {
  return (
    <div className="page">
      <FadeUp><Eyebrow>Follow Along</Eyebrow></FadeUp>
      <FadeUp delay={80}><BigTitle>Social <span style={{ color: C.teal }}>Media</span></BigTitle></FadeUp>
      <FadeUp delay={120}><Desc>Add your real handles, follower counts, and post images below.</Desc></FadeUp>
      <FadeUp delay={160}>
        <div className="social-grid">
          {SOCIALS.map(s => <SocCard key={s.cls} s={s} />)}
        </div>
      </FadeUp>
      <FadeUp delay={220}>
        <p className="post-label">// Recent posts — replace with real images</p>
        <div className="post-grid">
          {POST_LABELS.map((lbl, i) => <PostCell key={i} lbl={lbl} />)}
        </div>
      </FadeUp>
    </div>
  );
}

// ─── MERCH PAGE ──────────────────────────────────────────────────────────────
const MERCH = [
  { name: 'Product Name', desc: 'Add description, material and design details here.', price: '₹ —', badge: 'Bestseller' },
  { name: 'Product Name', desc: 'Add description, material and design details here.', price: '₹ —' },
  { name: 'Product Name', desc: 'Add description, material and design details here.', price: '₹ —', badge: 'Limited' },
  { name: 'Product Name', desc: 'Add description, material and design details here.', price: '₹ —' },
  { name: 'Product Name', desc: 'Add description, material and design details here.', price: '₹ —' },
  { name: 'Product Name', desc: 'Add description, material and design details here.', price: '₹ —' },
];

function MerchCard({ item, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <FadeUp delay={delay}>
      <div className={`merch-card ${hov ? 'hov' : ''}`} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
        <div className="merch-img">
          <span className="merch-glyph">◈</span>
          {item.badge && <div className="merch-badge">{item.badge}</div>}
        </div>
        <div className="merch-body">
          <div className="merch-name">{item.name}</div>
          <div className="merch-desc">{item.desc}</div>
          <div className="merch-row">
            <span className="merch-price">{item.price}</span>
            <button className="merch-cta">Add to Cart</button>
          </div>
        </div>
      </div>
    </FadeUp>
  );
}

function MerchPage() {
  return (
    <div className="page">
      <FadeUp><Eyebrow>The Shop</Eyebrow></FadeUp>
      <FadeUp delay={80}><BigTitle><span style={{ color: C.teal }}>Merch</span> Store</BigTitle></FadeUp>
      <FadeUp delay={120}><Desc>Add your products, prices and images here. Industrial design. Built to last.</Desc></FadeUp>
      <div className="merch-grid">
        {MERCH.map((m, i) => <MerchCard key={i} item={m} delay={i * 60} />)}
      </div>
    </div>
  );
}

// ─── MORE PAGE ───────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: '📡', title: 'Live Race Tracker', desc: 'Real-time lap updates on competition day with live leaderboard.', status: 'In Development', hot: true },
  { icon: '🎬', title: 'Build Series', desc: 'Episode-by-episode V1–V9 documentary with engineering commentary.', status: 'In Production', hot: true },
  { icon: '🗂', title: 'Interactive Car Breakdown', desc: 'Tap any component on a 3D diagram to reveal the decision behind it.', status: 'Concept Phase' },
  { icon: '🏫', title: 'STEM Outreach Hub', desc: 'Free resources for junior teams — templates, guides and mentoring.', status: 'Planned' },
  { icon: '📊', title: 'Performance Dashboard', desc: 'All 35+ test runs, drag estimates and mass evolution V1–V9.', status: 'In Development', hot: true },
  { icon: '🔑', title: 'Sponsor Portal', desc: 'Private login for sponsors — assets, metrics and event galleries.', status: 'Planned' },
  { icon: '🧠', title: 'Design Challenge', desc: 'Open-entry car body competition. Top 3 get fabricated and run.', status: 'Concept Phase' },
  { icon: '🤝', title: 'Alumni Network', desc: 'Where Blacksmith members go after the competition.', status: 'Planned' },
  { icon: '📦', title: 'Limited Merch Drops', desc: 'Edition-numbered drops tied to competition milestones.', status: 'Planned' },
];

const SPONSORS = ['Sponsor One', 'Sponsor Two', 'Sponsor Three', 'Sponsor Four', 'Sponsor Five', 'Sponsor Six'];

function SponsorTile({ name }) {
  const [hov, setHov] = useState(false);
  return (
    <div className={`sponsor-tile ${hov ? 'hov' : ''}`}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {name}
    </div>
  );
}

function FeatCard({ feat, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <FadeUp delay={delay}>
      <div className={`feat-card ${hov ? 'hov' : ''}`} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
        <div className="feat-bar" />
        <div className="feat-icon">{feat.icon}</div>
        <div className="feat-title">{feat.title}</div>
        <div className="feat-desc">{feat.desc}</div>
        <div className={`feat-status ${feat.hot ? 'hot' : ''}`}>{feat.status}</div>
      </div>
    </FadeUp>
  );
}

function MorePage() {
  return (
    <div className="page">
      <FadeUp><Eyebrow>Coming Soon</Eyebrow></FadeUp>
      <FadeUp delay={80}><BigTitle>What's <span style={{ color: C.teal }}>Next</span></BigTitle></FadeUp>
      <FadeUp delay={120}><Desc>Features in development. Each one exists for a reason — not filler.</Desc></FadeUp>
      <div className="feat-grid">
        {FEATURES.map((f, i) => <FeatCard key={f.title} feat={f} delay={i * 50} />)}
      </div>

      <div style={{ marginTop: '4rem' }}>
        <FadeUp><Eyebrow>Partners</Eyebrow></FadeUp>
        <FadeUp delay={80}><BigTitle>Our <span style={{ color: C.teal }}>Sponsors</span></BigTitle></FadeUp>
        <FadeUp delay={120}><Desc>Add your sponsors and link to their websites. Click tiles to update.</Desc></FadeUp>
        <FadeUp delay={160}>
          <div className="sponsor-grid">
            {SPONSORS.map((s, i) => <SponsorTile key={i} name={s} />)}
          </div>
        </FadeUp>
        <FadeUp delay={200}>
          <p className="sponsor-cta">
            Interested?{' '}
            <a href="#/" style={{ color: C.teal, textDecoration: 'none', borderBottom: `1px solid ${C.teal2}` }}>
              Download our prospectus →
            </a>
          </p>
        </FadeUp>
      </div>
    </div>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav({ active, onNav }) {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'team', label: 'Team' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'social', label: 'Social' },
    { id: 'merch', label: 'Merch' },
    { id: 'more', label: 'More' },
  ];
  return (
    <nav className="nav">
      <div className="nav-inner">
        <button className="nav-logo" onClick={() => onNav('home')}>
          <img src={LOGO_B64} alt="BM Logo" className="nav-logo-img" />
          <span className="nav-logo-text">BLACK<span style={{ color: C.teal }}>SMITH</span></span>
        </button>
        <div className="nav-links">
          {links.map(l => (
            <button
              key={l.id}
              className={`nav-link ${active === l.id ? 'active' : ''}`}
              onClick={() => onNav(l.id)}
            >
              {l.label}
            </button>
          ))}
          <button className="nav-pill" onClick={() => onNav('merch')}>Shop →</button>
        </div>
        {/* Mobile hamburger placeholder */}
        <button className="nav-burger" onClick={() => onNav('home')}>☰</button>
      </div>
    </nav>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ onNav }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">BLACK<span style={{ color: C.teal }}>SMITH</span></div>
          <p className="footer-tagline">
            Forged through iteration.<br />
            Refined under pressure.<br />
            Engineered, not guessed.
          </p>
        </div>
        {[
          ['Navigate', [['Home','home'],['Team','team'],['Portfolio','portfolio'],['Social','social'],['Merch','merch'],['More','more']]],
          ['Contact', [['team@blacksmith-motors.in', null],['Sponsor Enquiries', null],['Press Kit', null],['Join the Team', null]]],
          ['Competition', [['STEM Racing India', null],['National Qualifier 2026', null],['F1 in Schools', null],['Rulebook 2026', null]]],
        ].map(([title, links]) => (
          <div key={title} className="footer-col">
            <div className="footer-col-title">{title}</div>
            <ul className="footer-links">
              {links.map(([label, page]) => (
                <li key={label}>
                  <a href="#/" className="footer-link" onClick={page ? () => onNav(page) : undefined}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© 2026 Blacksmith Motors · STEM Racing India</span>
        <span style={{ color: C.teal }}>BM-R9 // National Qualifier 2026</span>
      </div>
    </footer>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('home');

  const handleNav = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const PageMap = {
    home:      <HomePage onNav={handleNav} />,
    team:      <TeamPage />,
    portfolio: <PortfolioPage />,
    social:    <SocialPage />,
    merch:     <MerchPage />,
    more:      <MorePage />,
  };

  return (
    <div className="app">
      {/* Ambient orbs */}
      <div className="ambient">
        <div className="amb-orb amb1" />
        <div className="amb-orb amb2" />
      </div>

      <Nav active={page} onNav={handleNav} />
      <Ticker />

      <main className="main">
        {PageMap[page] || <HomePage onNav={handleNav} />}
      </main>

      <Footer onNav={handleNav} />
    </div>
  );
}
