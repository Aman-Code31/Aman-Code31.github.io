import React, { useEffect, useState } from 'react';
import content from './content.json';

function Arrow({ down = false }) {
  return <svg aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: '-.13em' }}><path d={down ? 'M4 4l8 8M6 12h6V6' : 'M4 12l8-8M6 4h6v6'} /></svg>;
}

function SignalExample({ example }) {
  return (
    <figure className="signal-example" id="neurotrade-signal-example">
      <figcaption>{example.label}</figcaption>
      <dl className="signal-pair">
        <div><dt>Price forecast · {example.forecast}</dt><dd>{example.forecastDetail}</dd></div>
        <div><dt>Headline sentiment · {example.sentiment}</dt><dd>{example.sentimentDetail}</dd></div>
      </dl>
      <p>{example.takeaway}</p>
    </figure>
  );
}

function CoachExample() {
  return (
    <figure id="mockstar-coach-example" className="coach-example">
      <figcaption>MockStar Coach · fictional example</figcaption>
      <dl>
        <div><dt>Saved interview note</dt><dd>Named the cache but didn’t explain invalidation.</dd></div>
        <div><dt>Candidate asks</dt><dd>What should I practice next?</dd></div>
        <div><dt>Example practice drill</dt><dd>Explain when a cached response goes stale, how you would refresh it, and one trade-off.</dd></div>
      </dl>
      <p>No recording or sign-in is needed to read this example.</p>
    </figure>
  );
}

const systems = {
  mockstar: [
    ['Capture', 'Next.js · résumé and recorded answers'],
    ['Review', 'FastAPI · Gemini grading + MediaPipe / OpenCV'],
    ['Debrief', 'Coach retrieves feedback from Supabase Postgres / pgvector']
  ],
  neurotrade: [
    ['Request', 'React · choose a market ticker'],
    ['Analyse', 'FastAPI · LSTM on prices, FinBERT on headlines'],
    ['Present', 'Gemini writes insights; MongoDB stores saved results']
  ]
};

function Architecture({ project }) {
  return <figure className={'architecture ' + project.id}>
    <figcaption>{project.name + ' system flow'} <span>Based on the project source</span></figcaption>
    <ol>{systems[project.id].map(([label, detail]) => <li key={label}><strong>{label}</strong><span>{detail}</span></li>)}</ol>
  </figure>;
}

function ProjectCard({ project }) {
  return (
    <article className="project" id={project.id} aria-labelledby={project.id + '-title'}>
      <div className="p-main">
        <p className="kicker">{project.type}</p>
        <h3 id={project.id + '-title'}>{project.name}</h3>
        <p className="dates">{project.dates}</p>
        <p>{project.intro}</p>
        <p>{project.role}{project.id === 'mockstar' && <> <a href="https://github.com/aryanassit/MOCKSTAR#-team">Team credits</a>.</>}</p>
        {project.id === 'mockstar' && <p><a href="https://github.com/aryanassit/MOCKSTAR/pull/4">Merged PR #4: feedback chatbot <span aria-hidden="true"><Arrow /></span></a></p>}
        <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <div className="project-actions">
          <a className="project-link" href={project.live} aria-describedby={project.id + '-access'}>Open {project.name} <span aria-hidden="true"><Arrow /></span></a>
          <a className="project-link" href={project.url} aria-label={'View ' + project.name + ' source code'}>View source <span aria-hidden="true"><Arrow /></span></a>
          <span className="app-access" id={project.id + '-access'}>Sign-in required to use the app</span>
        </div>
      </div>
      <div className="p-side">
        <h4 className="kicker">Highlights</h4>
        <ul className="highlights">{project.highlights.map(h => <li key={h}>{h}</li>)}</ul>
        <details className="implementation">
          <summary>Implementation notes<span className="sr-only"> for {project.name}</span></summary>
          <dl>{project.implementation.map(([choice, reason]) => <div key={choice}><dt>{choice}</dt><dd>{reason}</dd></div>)}</dl>
        </details>
      </div>
      <Architecture project={project} />
    </article>
  );
}

const words = ['AI apps', 'REST APIs', 'ML dashboards', 'interview tools'];

function Rotor() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timers = motion.matches ? [] : [1, 2, 3, 0].map((word, step) =>
      setTimeout(() => setI(word), 1450 * (step + 1))
    );
    const stop = () => timers.forEach(clearTimeout);
    const onPreference = () => { if (motion.matches) { stop(); setI(0); } };
    motion.addEventListener('change', onPreference);
    return () => { stop(); motion.removeEventListener('change', onPreference); };
  }, []);
  return <span className="rotor">{words.map((w, k) => <span key={w} className={k === i ? 'on' : ''} aria-hidden={k !== i}>{w}</span>)}</span>;
}

function Letters({ text, from = 0 }) {
  return <span className="word" aria-hidden="true">{[...text].map((c, k) => <span className="char" style={{ '--i': k + from }} key={k}><span className="glyph">{c}</span></span>)}</span>;
}

function NavLink({ href, label }) {
  return <a href={href}><span>{label}</span></a>;
}

const routes = [
  { id: 'projects', label: 'Work', cue: 'See the builds', detail: 'AI interview practice and a market research dashboard.', tone: 'violet' },
  { id: 'skills', label: 'Skills', cue: 'Explore the stack', detail: 'AI models, web apps, and the tools behind them.', tone: 'cyan' },
  { id: 'education', label: 'Education', cue: 'See the timeline', detail: 'Computer science, coursework, and certifications.', tone: 'amber' },
  { id: 'contact', label: 'Contact', cue: 'Get in touch', detail: 'Find my GitHub, LinkedIn, and email.', tone: 'mint' },
];

function SectionCards() {
  return (
    <nav className="section-cards" aria-label="Explore the portfolio">
      {routes.map(({ id, label, cue, detail, tone }, i) => (
        <a className={'section-card ' + tone} href={'#' + id} key={id}>
          <span className="route-number" aria-hidden="true">0{i + 1} /</span>
          <span className="route-name">{label}</span>
          <span className="route-detail">{detail}</span>
          <span className="route-cue">{cue} <Arrow down /></span>
        </a>
      ))}
    </nav>
  );
}

function usePagePointer() {
  useEffect(() => {
    const layer = document.getElementById('page-pointer');
    if (!layer) return;
    const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let point;
    let active = false;
    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      point = undefined;
      if (active) layer.removeAttribute('data-pointer');
      active = false;
    };
    const paint = () => {
      frame = 0;
      if (!point) return;
      const { x, y, card } = point;
      const box = card?.getBoundingClientRect();
      layer.style.setProperty('--pointer-x', x + 'px');
      layer.style.setProperty('--pointer-y', y + 'px');
      if (!active) layer.setAttribute('data-pointer', '');
      active = true;
      if (box) {
        card.style.setProperty('--mx', (x - box.left) + 'px');
        card.style.setProperty('--my', (y - box.top) + 'px');
      }
    };
    const move = event => {
      if (!motion.matches || event.pointerType !== 'mouse') { reset(); return; }
      point = {
        x: event.clientX,
        y: event.clientY,
        card: event.target.closest?.('.project, .skill-grid article, .more article'),
      };
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = event => { if (!event.relatedTarget) reset(); };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', leave);
    document.addEventListener('pointercancel', reset);
    document.addEventListener('visibilitychange', reset);
    window.addEventListener('blur', reset);
    motion.addEventListener('change', reset);
    return () => {
      reset();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', leave);
      document.removeEventListener('pointercancel', reset);
      document.removeEventListener('visibilitychange', reset);
      window.removeEventListener('blur', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);
}

function useMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bar = document.getElementById('progress');
    const header = document.querySelector('.top');
    const links = [...document.querySelectorAll('.top nav a')];
    const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
    const syncClearance = () => {
      if (header) root.style.setProperty('--sticky-clearance', Math.ceil(header.getBoundingClientRect().height + 14) + 'px');
    };
    syncClearance();
    let current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
      header?.classList.toggle('stuck', window.scrollY > 8);
      const line = Math.max((header?.getBoundingClientRect().bottom ?? 0) + 8, parseFloat(getComputedStyle(root).scrollPaddingTop) + 2);
      let next;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) next = section.id;
      }
      if (max > 0 && window.scrollY >= max - 2) next = sections.at(-1)?.id;
      if (current !== next) {
        current = next;
        for (const link of links) {
          if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        }
      }
    };
    const queueUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queueUpdate, { passive: true });
    const onResize = () => { syncClearance(); queueUpdate(); };
    window.addEventListener('resize', onResize);
    window.addEventListener('hashchange', queueUpdate);
    let reveal;
    if (!reduce && 'IntersectionObserver' in window) {
      const items = [...document.querySelectorAll('.section > *, .project, .skill-grid > article, .more > article, .timeline li')];
      items.forEach((el, i) => { el.setAttribute('data-reveal', ''); el.style.setProperty('--d', (i % 3) * 70 + 'ms'); });
      root.classList.add('js');
      reveal = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
      }), { threshold: 0.12 });
      items.forEach(el => reveal.observe(el));
    }
    return () => { window.removeEventListener('scroll', queueUpdate); window.removeEventListener('resize', onResize); window.removeEventListener('hashchange', queueUpdate); cancelAnimationFrame(frame); reveal?.disconnect(); };
  }, []);
}

const skillAreas = [
  {
    id: 'ai', title: 'AI & machine learning', groups: ['AI & ML'],
    description: 'I use Gemini and retrieval to work with text, OpenCV and MediaPipe for video signals, and LSTM and FinBERT to read two different kinds of market data.',
    links: [['mockstar', 'MockStar: interview feedback'], ['neurotrade', 'NeuroTrade: forecast and sentiment']],
  },
  {
    id: 'web', title: 'Full-stack development', groups: ['Web'],
    description: 'I build React and Next.js interfaces, style them with Tailwind CSS, and connect them to Python APIs with FastAPI.',
    links: [['mockstar', 'See MockStar’s app and API']],
  },
  {
    id: 'code', title: 'Languages & problem-solving', groups: ['Languages'],
    description: 'I use C++ for data structures and algorithms practice, Python for models and APIs, and JavaScript and TypeScript for the web.',
    links: [['education', 'See coursework and practice']],
  },
  {
    id: 'data', title: 'Data, deployment & tools', groups: ['Data & cloud', 'Tools'],
    description: 'I use Supabase for interview feedback and MongoDB for NeuroTrade’s saved results. Git and GitHub help me track and review changes.',
    links: [['neurotrade', 'See NeuroTrade’s stack']],
  },
];

function TechnicalSkills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <p className="skills-eyebrow">The stack behind the work</p>
      <h2 id="skills-title">Technical skills</h2>
      <div className="skill-grid">
        {skillAreas.map(({ id, title, groups, description, links }) => (
          <article key={id} className={'skill-card ' + id}>
            <h3>{title}</h3>
            <p>{description}</p>
            {groups.map(group => (
              <ul key={group} className="tags" aria-label={group}>{content.groups[group].map(skill => <li key={skill}>{skill}</li>)}</ul>
            ))}
            <ul className="skill-links">{links.map(([target, label]) => <li key={target}><a href={'#' + target}>{label} <span aria-hidden="true"><Arrow /></span></a></li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function App() {
  useMotion();
  usePagePointer();
  return <>
    <div id="page-pointer" className="page-pointer" aria-hidden="true" />
    <div id="progress" className="progress" aria-hidden="true" />
    <a className="skip" href="#main">Skip to content</a>
    <header className="top">
      <nav aria-label="Main navigation">{routes.map(({ id, label }) => <NavLink key={id} href={'#' + id} label={label} />)}</nav>
    </header>
    <main id="main" tabIndex="-1" className="wrap">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div>
          <p className="intro-label">Computer science / AI &amp; full-stack</p>
          <h1 id="hero-title" aria-label="Aman Verma."><Letters text="Aman" /> <span className="last"><Letters text="Verma." from={4} /></span></h1>
          <p className="lede"><span className="build"><span className="build-prefix">I build</span>{' '}<Rotor /></span><span className="rest">From the API and model pipeline to the screen people actually use.</span></p>
          <p className="meta">B.Tech Computer Science, K.R. Mangalam University </p>
          <div className="actions"><a className="secondary" href="./aman-verma-resume.pdf" download>Download résumé (PDF)</a><a className="secondary" href={content.contact.github}>GitHub <span aria-hidden="true"><Arrow /></span></a><a className="secondary" href={content.contact.linkedin}>LinkedIn <span aria-hidden="true"><Arrow /></span></a></div>
        </div>
      </section>
      <SectionCards />
      <section id="projects" className="section" aria-labelledby="projects-title">
        <h2 id="projects-title">Selected work</h2>
        {content.projects.map(project => <ProjectCard project={project} key={project.id} />)}
        <details className="walkthroughs" id="walkthroughs">
          <summary>Illustrative walkthroughs <span>Fictional data · no sign-in</span></summary>
          <div className="example-grid">
            <CoachExample />
            <SignalExample example={content.projects.find(project => project.id === 'neurotrade').example} />
          </div>
        </details>
      </section>
      <TechnicalSkills />
      <section id="education" className="section" aria-labelledby="education-title">
        <h2 id="education-title">Education &amp; journey</h2>
        <div className="more education-layout">
          <article className="coursework-card">
            <div>
              <h3>Coursework</h3>
              <ul className="tags">
                <li>Data Structures &amp; Algorithms</li>
                <li>Object-Oriented Programming</li>
                <li>Web Development</li>
                <li>Operating Systems</li>
              </ul>
            </div>
            <div>
              <h3>Practice</h3>
              <p>150+ LeetCode problems solved.</p>
            </div>
          </article>
          <article>
            <h3>Timeline</h3>
            <ol className="timeline">{content.timeline.map(([year, title, detail]) => <li key={title}><time>{year}</time><strong>{title}</strong><span>{detail}</span></li>)}</ol>
          </article>
        </div>
      </section>
      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Let's connect.</h2>
        <p className="contact-note">Email is the quickest way to reach me. I'm happy to talk through any project on this page.</p>
        <div className="contact-links">
          <div className="contact-card email">
            <span className="contact-channel">Email</span>
            <a className="email-action" href={'mailto:' + content.contact.email}>
              <strong>Send an email</strong><span aria-hidden="true"><Arrow /></span>
            </a>
            <p className="contact-address">{content.contact.email}</p>
          </div>
          <a className="contact-card linkedin" href={content.contact.linkedin}><span className="contact-channel">LinkedIn</span><strong>Connect on LinkedIn</strong><span aria-hidden="true"><Arrow /></span></a>
          <a className="contact-card github" href={content.contact.github}><span className="contact-channel">GitHub</span><strong>View GitHub</strong><span aria-hidden="true"><Arrow /></span></a>
        </div>
      </section>
    </main>
    <footer className="wrap foot"><span>© 2026 Aman Verma</span></footer>
  </>;
}
