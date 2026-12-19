import { ArrowUpRight, Play, Mail, Clapperboard, Sparkles } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

const projects = [
  {
    number: '01', accent: 'red', category: 'Business / Fraud',
    title: "How a 19-Year-Old Fooled America's Most Powerful People",
    description: 'The Theranos story — how Elizabeth Holmes fooled America’s most powerful people.',
    duration: '10 min · 5:30 AVD', featured: true,
    thumbnail: 'https://i.ytimg.com/vi/JQJlXZi6eHY/maxresdefault.jpg',
    url: 'https://youtu.be/JQJlXZi6eHY',
  },
  {
    number: '02', accent: 'orange', category: 'Festival / Comeback',
    title: "He Sold a Luxury Festival That Didn't Exist — Now It's Coming Back",
    description: 'The Fyre Festival story — he sold a luxury festival that didn’t exist, and now it’s coming back.',
    duration: '10 min · Unpublished',
    thumbnail: '/He_s_BACK___3.png', url: '',
  },
  {
    number: '03', accent: 'teal', category: 'History / Politics',
    title: 'The Cuban Missile Crisis',
    description: 'A documentary exploring the tense 13 days that brought the world close to nuclear war.',
    duration: 'Documentary',
    thumbnail: 'https://drive.google.com/thumbnail?id=1Tx_VBUg47GjyvmFv6xsjc1WsYqHf_EgZ&sz=w1600',
    url: 'https://drive.google.com/file/d/1M9C9-0kOgXIvitzRSDMuP6HnCMkyM0nk/view',
  },
  {
    number: '04', accent: 'amber', category: 'Documentary / History',
    title: 'The Rise and Fall of Waggoner Ranch',
    description: 'A 30-minute historical documentary exploring the story and legacy of one of America’s largest ranches.',
    duration: '30 min',
    thumbnail: 'https://i.ytimg.com/vi/gG0nbwRSzr8/maxresdefault.jpg',
    url: 'https://youtu.be/gG0nbwRSzr8',
  },
  {
    number: '05', accent: 'purple', category: 'History / Storytelling',
    title: 'The Fuller Brush Man',
    description: 'A historical story brought to life through documentary-style editing and visual storytelling.',
    duration: '41 min',
    thumbnail: 'https://i.ytimg.com/vi/RVrDzr_4VJk/maxresdefault.jpg',
    url: 'https://youtu.be/RVrDzr_4VJk',
  },
];

function ProjectCard({ p }) {
  const className = 'card accent-' + p.accent + (p.featured ? ' card-featured' : '');
  const inner = (
    <>
      <div className="card-media">
        <img src={p.thumbnail} alt={p.title} loading={p.featured ? 'eager' : 'lazy'} />
        <span className="card-number">{p.number}</span>
        {p.url ? <span className="play"><Play size={20} fill="currentColor" /></span> : <span className="soon">Unpublished</span>}
      </div>
      <div className="card-body">
        <div className="card-meta"><span className="pill">{p.category}</span><span className="duration">{p.duration}</span></div>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <span className="watch">{p.url ? <>Watch the film <ArrowUpRight size={16} /></> : 'Coming soon'}</span>
      </div>
    </>
  );
  return p.url ? (
    <a className={className} href={p.url} target="_blank" rel="noreferrer" aria-label={'Watch ' + p.title}>{inner}</a>
  ) : (
    <article className={className} aria-label={p.title + ' (unpublished)'}>{inner}</article>
  );
}

const ticker = 'Documentary ✦ History ✦ True stories ✦ Archival film ✦ Visual storytelling ✦ ';

export default function App() {
  return <>
    <div className="ticker" aria-hidden="true"><div className="ticker-track"><span>{ticker.repeat(4)}</span><span>{ticker.repeat(4)}</span></div></div>
    <header className="site-header">
      <a className="logo" href="#top"><Clapperboard size={22} /> Adnan M. Workicho</a>
      <nav><a href="#work">Work</a><a href="#about">About</a><a href="#approach">Approach</a></nav>
      <a className="header-cta" href="mailto:adnanpubgmethio@gmail.com">Start a project <ArrowUpRight size={16} /></a>
    </header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><Sparkles size={15} /> Video editor · Documentary storyteller</p>
          <h1>I build <span className="highlight">documentaries</span> <em>that hold.</em></h1>
          <p className="intro">I shape research, archival footage and raw ideas into documentaries that hold attention and bring stories to life.</p>
          <div className="hero-actions">
            <a className="btn btn-dark" href="#work">Explore selected work <ArrowUpRight size={17} /></a>
            <a className="btn btn-light" href="mailto:adnanpubgmethio@gmail.com"><Mail size={17} /> adnanpubgmethio@gmail.com</a>
          </div>
          <div className="chips">
            <span className="chip chip-yellow">Longest documentary — 42 min</span>
            <span className="chip chip-teal">Theranos — 5:30 AVD</span>
            <span className="chip chip-pink">History · Fraud · Comebacks</span>
          </div>
        </div>
        <div className="hero-collage" aria-hidden="true">
          <figure className="frame frame-main"><img src="https://i.ytimg.com/vi/JQJlXZi6eHY/maxresdefault.jpg" alt="" /><figcaption>Theranos — featured film</figcaption></figure>
          <figure className="frame frame-small"><img src="/He_s_BACK___3.png" alt="" /><figcaption>He’s back?</figcaption></figure>
          <div className="badge">42<span>min longest<br />documentary</span></div>
          <div className="star">✦</div>
        </div>
      </section>
      <div className="filmstrip" aria-hidden="true" />
      <section id="work" className="work">
        <div className="section-head">
          <div><p className="eyebrow eyebrow-red">A few stories I’ve worked on</p><h2>Selected <em>work.</em></h2></div>
          <p className="section-note">Fraud, festivals, missiles, ranches and door-to-door legends — cut to keep you watching.</p>
        </div>
        <div className="grid">
          {projects.map((p) => <ProjectCard key={p.number} p={p} />)}
        </div>
      </section>
      <section className="manifesto">
        <p className="eyebrow eyebrow-light">The idea behind the edit</p>
        <h2>Not just footage.<br /><em>A point of view.</em></h2>
        <p>Every frame has a purpose. Every cut moves the story forward. The goal is simple: make people stay, feel something, and remember what they watched.</p>
      </section>
      <section id="about" className="about">
        <p className="eyebrow eyebrow-teal">A little about me</p>
        <h2>I’m Adnan. I believe a good edit should make a story <em>impossible to leave.</em></h2>
        <p className="about-text">I’m a video editor focused on documentary storytelling, historical content and engaging YouTube videos. I work with archival visuals, animated maps, sound design and thoughtful pacing to bring stories to life.</p>
      </section>
      <section id="approach" className="approach">
        <p className="eyebrow eyebrow-purple">What I bring to the story</p>
        <h2>Craft behind <em>the cut.</em></h2>
        <div className="rows">
          <p><span className="row-num num-red">01</span> Documentary &amp; long-form editing</p>
          <p><span className="row-num num-orange">02</span> Historical research visuals &amp; archival footage</p>
          <p><span className="row-num num-teal">03</span> Animated maps, titles &amp; motion graphics</p>
          <p><span className="row-num num-purple">04</span> Sound design, pacing &amp; YouTube Shorts</p>
        </div>
      </section>
      <footer id="contact">
        <p className="eyebrow eyebrow-light">Have a story to tell?</p>
        <h2>Let’s make<br />it <em>matter.</em></h2>
        <div className="contact-actions">
          <a className="btn btn-yellow" href="mailto:adnanpubgmethio@gmail.com"><Mail size={18} /> adnanpubgmethio@gmail.com</a>
          <a className="btn btn-outline" href="https://www.upwork.com/freelancers/~01fec14a5f7546a2e8" target="_blank" rel="noreferrer">Find me on Upwork <ArrowUpRight size={18} /></a>
        </div>
        <div className="footer-bottom"><span>Adnan / Video Editor</span><span>© 2026 All rights reserved</span></div>
      </footer>
    </main>
    <Analytics />
  </>;
}
