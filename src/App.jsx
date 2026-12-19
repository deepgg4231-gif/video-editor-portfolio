import { ArrowUpRight, Play, Mail } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

const archive = {
  jfk: 'https://commons.wikimedia.org/wiki/Special:FilePath/1942_JFK_uniform_portrait.jpg',
  wwii: 'https://commons.wikimedia.org/wiki/Special:FilePath/British_and_Russian_soldiers_on_the_balcony_of_the_ruins_of_Reichstag.jpg',
  apollo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Photograph_of_the_Apollo_11_Crew_-_NARA_-_4957611.jpg',
  berlin: 'https://commons.wikimedia.org/wiki/Special:FilePath/THE_BERLIN_WALL_1961_-_1989_CT2246.jpg',
};

const projects = [
  {
    number: '01',
    category: 'BUSINESS / FRAUD',
    title: "How a 19-Year-Old Fooled America's Most Powerful People",
    description: 'The Theranos story — how Elizabeth Holmes fooled America’s most powerful people.',
    duration: '10 MIN · 5:30 AVD',
    style: 'theranos',
    featured: true,
    label: 'SELECTED FILM',
    thumbnail: 'https://i.ytimg.com/vi/JQJlXZi6eHY/maxresdefault.jpg',
    url: 'https://youtu.be/JQJlXZi6eHY',
  },
  {
    number: '02',
    category: 'FESTIVAL / COMEBACK',
    title: "He Sold a Luxury Festival That Didn't Exist — Now It's Coming Back",
    description: 'The Fyre Festival story — he sold a luxury festival that didn’t exist, and now it’s coming back.',
    duration: '10 MIN · UNPUBLISHED',
    style: 'fyre',
    label: 'UNPUBLISHED',
    thumbnail: '/He_s_BACK___1.png',
    url: '',
  },
  {
    number: '03',
    category: 'HISTORY / POLITICS',
    title: 'The Cuban Missile Crisis',
    description: 'A documentary exploring the tense 13 days that brought the world close to nuclear war.',
    duration: 'DOCUMENTARY',
    style: 'missile',
    label: 'SELECTED FILM',
    thumbnail: 'https://drive.google.com/thumbnail?id=1Tx_VBUg47GjyvmFv6xsjc1WsYqHf_EgZ&sz=w1600',
    url: 'https://drive.google.com/file/d/1M9C9-0kOgXIvitzRSDMuP6HnCMkyM0nk/view',
  },
  {
    number: '04',
    category: 'DOCUMENTARY / HISTORY',
    title: 'The Rise and Fall of Waggoner Ranch',
    description: 'A 30-minute historical documentary exploring the story and legacy of one of America’s largest ranches.',
    duration: '30 MIN',
    style: 'ranch',
    label: 'SELECTED FILM',
    thumbnail: 'https://i.ytimg.com/vi/gG0nbwRSzr8/maxresdefault.jpg',
    url: 'https://youtu.be/gG0nbwRSzr8',
  },
  {
    number: '05',
    category: 'HISTORY / STORYTELLING',
    title: 'The Fuller Brush Man',
    description: 'A historical story brought to life through documentary-style editing and visual storytelling.',
    duration: '41 MIN',
    style: 'brush',
    label: 'SELECTED FILM',
    thumbnail: 'https://i.ytimg.com/vi/RVrDzr_4VJk/maxresdefault.jpg',
    url: 'https://youtu.be/RVrDzr_4VJk',
  },
];

function ProjectCard({ p }) {
  const className = 'project project-link' + (p.featured ? ' project-featured' : '');
  const inner = (
    <>
      <div className={'project-image ' + p.style} style={p.thumbnail ? { backgroundImage: 'linear-gradient(rgba(20,19,17,.12), rgba(20,19,17,.32)), url(' + p.thumbnail + ')', backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}>
        <span className="project-number">{p.number}</span>
        <span className="archive-label">{p.label}</span>
        {p.url ? <span className="play-mark"><Play size={19} fill="currentColor" /></span> : null}
      </div>
      <div className="project-info">
        <div>
          <p className="eyebrow">{p.category}</p>
          <h3>{p.title}</h3>
          <p className="project-description">{p.description}</p>
        </div>
        <span className="duration">{p.duration}</span>
      </div>
    </>
  );
  return p.url ? (
    <a className={className} href={p.url} target="_blank" rel="noreferrer" aria-label={'Watch ' + p.title}>{inner}</a>
  ) : (
    <article className={className} aria-label={p.title + ' (unpublished)'}>{inner}</article>
  );
}

export default function App() {
  return <>
    <header className="site-header">
      <a className="logo" href="#top">Adnan M. Workicho<span>.</span></a>
      <nav>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#approach">Approach</a>
      </nav>
      <a className="header-cta" href="#contact">Start a project <ArrowUpRight size={16} /></a>
    </header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">VIDEO EDITOR / DOCUMENTARY STORYTELLER</p>
          <h1>I build<br />documentaries<br /><em>that hold.</em></h1>
          <p className="intro">I shape research, archival footage and raw ideas into documentaries that hold attention and bring stories to life.</p>
          <a className="primary" href="#work">Explore selected work <ArrowUpRight size={17} /></a>
        </div>
        <div className="hero-visual">
          <div className="hero-image main-image" style={{ backgroundImage: 'url(' + archive.jfk + ')' }} />
          <div className="hero-image second-image" style={{ backgroundImage: 'url(' + archive.wwii + ')' }} />
          <div className="hero-image third-image" style={{ backgroundImage: 'url(' + archive.berlin + ')' }} />
          <div className="hero-note"><span>LONGEST DOCUMENTARY — 42 MIN</span><span>DOCUMENTARY • HISTORY • VISUAL STORYTELLING</span></div>
          <div className="hero-stamp">CUT WITH<br />PURPOSE<span>✳</span></div>
        </div>
      </section>
      <section className="manifesto">
        <div className="manifesto-image" style={{ backgroundImage: 'url(' + archive.apollo + ')' }} />
        <p className="eyebrow">THE IDEA BEHIND THE EDIT</p>
        <h2>Not just footage.<br /><em>A point of view.</em></h2>
        <p className="manifesto-text">Every frame has a purpose. Every cut moves the story forward. The goal is simple: make people stay, feel something, and remember what they watched.</p>
      </section>
      <section id="work" className="work">
        <div className="section-heading">
          <p className="eyebrow">A FEW STORIES I’VE WORKED ON</p>
          <h2>Selected <em>work.</em></h2>
        </div>
        <div className="section-aside">DOCUMENTARY / YOUTUBE / SHORT-FORM</div>
        <div className="project-grid">
          {projects.map((p) => <ProjectCard key={p.number} p={p} />)}
        </div>
      </section>
      <section id="about" className="about">
        <div className="about-side">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <span className="about-mark">A.</span>
        </div>
        <div>
          <h2>I believe a good edit should make a story <em>impossible to leave.</em></h2>
          <p>I’m Adnan, a video editor focused on documentary storytelling, historical content and engaging YouTube videos. I work with archival visuals, animated maps, sound design and thoughtful pacing to bring stories to life.</p>
        </div>
      </section>
      <section id="approach" className="approach">
        <p className="eyebrow">WHAT I BRING TO THE STORY</p>
        <h2>Craft behind<br /><em>the cut.</em></h2>
        <div className="service-list">
          <p><span>01</span> Documentary & long-form editing <ArrowUpRight size={17} /></p>
          <p><span>02</span> Historical research visuals & archival footage <ArrowUpRight size={17} /></p>
          <p><span>03</span> Animated maps, titles & motion graphics <ArrowUpRight size={17} /></p>
          <p><span>04</span> Sound design, pacing & YouTube Shorts <ArrowUpRight size={17} /></p>
        </div>
      </section>
      <footer id="contact">
        <div>
          <p className="eyebrow">HAVE A STORY TO TELL?</p>
          <h2>Let’s make<br />it <em>matter.</em></h2>
        </div>
        <div className="contact-actions">
          <a className="primary" href="mailto:adnanpubgmethio@gmail.com"><Mail size={17} /> Email me <ArrowUpRight size={17} /></a>
          <a className="contact-email" href="mailto:adnanpubgmethio@gmail.com">adnanpubgmethio@gmail.com</a>
          <a className="upwork-link" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px', backgroundColor: '#14a800', color: '#ffffff', fontSize: '14px', fontWeight: 700, padding: '16px 26px', minHeight: '52px', border: '1px solid #14a800', borderRadius: '4px', textDecoration: 'none' }} href="https://www.upwork.com/freelancers/~01fec14a5f7546a2e8" target="_blank" rel="noreferrer">Find me on Upwork <ArrowUpRight size={18} /></a>
        </div>
        <div className="footer-bottom"><span>Adnan / Video Editor</span><span>© 2026 ALL RIGHTS RESERVED</span></div>
      </footer>
    </main>
    <Analytics />
  </>;
}
