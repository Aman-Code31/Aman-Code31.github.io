import React, { useEffect, useRef, useState } from 'react';
import content from './content.json';

function CountUp({ prefix = '', value, suffix = '' }) {
  const [n, setN] = useState(value);
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    let raf;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = now => {
        const t = Math.min(1, (now - start) / 1100);
        setN(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <strong ref={ref}>{prefix}{n}{suffix}</strong>;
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
        {project.id === 'mockstar' && <p><a href="https://github.com/aryanassit/MOCKSTAR/pull/4">Pull request: retrieval-augmented chatbot <span aria-hidden="true">↗</span></a></p>}
        <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <a className="project-link" href={project.url}>View {project.name} on GitHub <span aria-hidden="true">↗</span></a>
      </div>
      <div className="p-side">
        {project.metrics && <div className="metrics">{project.metrics.map(m => <div className="metric" key={m.label}><CountUp prefix={m.prefix} value={m.value} suffix={m.suffix} /><span>{m.label}</span></div>)}</div>}
        <h4 className="kicker">Highlights</h4>
        <ul className="highlights">{project.highlights.map(h => <li key={h}>{h}</li>)}</ul>
        <details className="implementation">
          <summary>Implementation notes<span className="sr-only"> for {project.name}</span></summary>
          <dl>{project.implementation.map(([choice, reason]) => <div key={choice}><dt>{choice}</dt><dd>{reason}</dd></div>)}</dl>
        </details>
      </div>
    </article>
  );
}

const words = ['AI apps', 'REST APIs', 'ML dashboards', 'interview tools'];

function Rotor() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const first = setTimeout(() => setI(1), 1600);
    const last = setTimeout(() => setI(0), 3200);
    const stop = () => { clearTimeout(first); clearTimeout(last); };
    const onPreference = () => { if (motion.matches) { stop(); setI(0); } };
    motion.addEventListener('change', onPreference);
    return () => { stop(); motion.removeEventListener('change', onPreference); };
  }, []);
  return <span className="rotor">{words.map((w, k) => <span key={w} className={k === i ? 'on' : ''} aria-hidden={k !== i}>{w}</span>)}</span>;
}

function Letters({ text, from = 0 }) {
  return <span className="word" aria-hidden="true">{[...text].map((c, k) => <span className="char" style={{ '--i': k + from }} key={k}>{c}</span>)}</span>;
}

function NavLink({ href, label }) {
  return <a href={href}><span className="mask"><span className="inner" data-text={label}>{label}</span></span></a>;
}

function useMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bar = document.getElementById('progress');
    const header = document.querySelector('.top');
    const links = [...document.querySelectorAll('.top nav a')];
    const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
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
    window.addEventListener('resize', queueUpdate);
    window.addEventListener('hashchange', queueUpdate);
    const spot = e => { const c = e.target.closest?.('.project, .skill-grid article, .more article'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); };
    document.addEventListener('pointermove', spot, { passive: true });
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
    return () => { window.removeEventListener('scroll', queueUpdate); window.removeEventListener('resize', queueUpdate); window.removeEventListener('hashchange', queueUpdate); cancelAnimationFrame(frame); document.removeEventListener('pointermove', spot); reveal?.disconnect(); };
  }, []);
}

export function App() {
  useMotion();
  return <>
    <div id="progress" className="progress" aria-hidden="true" />
    <a className="skip" href="#main">Skip to content</a>
    <header className="top">
      <a className="wordmark" href="#top" aria-label="Aman Verma home">AV<span>.</span></a>
      <nav aria-label="Main navigation"><NavLink href="#projects" label="Work" /><NavLink href="#skills" label="Skills" /><NavLink href="#education" label="Education" /><NavLink href="#contact" label="Contact" /></nav>
    </header>
    <main id="main" tabIndex="-1" className="wrap">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div>
          <h1 id="hero-title" aria-label="Aman Verma."><Letters text="Aman" /> <span className="last"><Letters text="Verma." from={4} /></span></h1>
          <p className="lede"><span className="build">I build <Rotor /></span><span className="rest">From the API and model pipeline to the screen people actually use.</span></p>
          <p className="meta">B.Tech Computer Science, K.R. Mangalam University </p>
          <div className="actions"><a className="primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a><a className="secondary" href={content.contact.github}>GitHub <span aria-hidden="true">↗</span></a><a className="secondary" href={content.contact.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
      <section id="projects" className="section" aria-labelledby="projects-title">
        <h2 id="projects-title">Selected work</h2>
        {content.projects.map(project => <ProjectCard project={project} key={project.id} />)}
      </section>
      <section id="skills" className="section" aria-labelledby="skills-title">
        <h2 id="skills-title">Technical skills</h2>
        <div className="skill-grid">{Object.entries(content.groups).map(([group, skills]) => <article key={group}><h3>{group}</h3><ul className="tags">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div>
      </section>
      <section id="education" className="section" aria-labelledby="education-title">
        <h2 id="education-title">Education &amp; journey</h2>
        <div className="more">
          <article>
            <h3>Timeline</h3>
            <ol className="timeline">{content.timeline.map(([year, title, detail]) => <li key={title}><time>{year}</time><strong>{title}</strong><span>{detail}</span></li>)}</ol>
          </article>
          <article>
            <h3>Coursework</h3>
            <p>Data Structures &amp; Algorithms, Object-Oriented Programming, Web Development, Operating Systems.</p>
            <h3>Practice</h3>
            <p>150+ LeetCode problems solved.</p>
          </article>
        </div>
      </section>
      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Let's connect.</h2>
        <p className="contact-note">Email is the quickest way to reach me. I'm happy to talk through any project on this page.</p>
        <div className="contact-links">
          <a className="contact-card" href={'mailto:' + content.contact.email}><span className="kicker">Email</span><strong>{content.contact.email}</strong><span aria-hidden="true">→</span></a>
          <a className="contact-card" href={content.contact.linkedin}><span className="kicker">LinkedIn</span><strong>aman-verma109</strong><span aria-hidden="true">↗</span></a>
          <a className="contact-card" href={content.contact.github}><span className="kicker">GitHub</span><strong>Aman-Code31</strong><span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
    <footer className="wrap foot"><span>© 2026 Aman Verma</span></footer>
  </>;
}
