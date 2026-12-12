import React, { useEffect } from 'react';
import content from './content.json';

function ProjectCard({ project }) {
  return (
    <article className="project" id={project.id} aria-labelledby={project.id + '-title'}>
      <p className="kicker">{project.type}</p>
      <h3 id={project.id + '-title'}>{project.name}</h3>
      <p>{project.intro}</p>
      <p>{project.role}{project.id === 'mockstar' && <> <a href="https://github.com/aryanassit/MOCKSTAR#-team">Team credits</a>.</>}</p>
      {project.id === 'mockstar' && <p><a href="https://github.com/aryanassit/MOCKSTAR/pull/4">Pull request: retrieval-augmented chatbot <span aria-hidden="true">↗</span></a></p>}
      <details>
        <summary>How it works</summary>
        <dl>{project.notes.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
      </details>
      <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <a className="project-link" href={project.url}>View {project.name} on GitHub <span aria-hidden="true">↗</span></a>
    </article>
  );
}

function useMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bar = document.getElementById('progress');
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
      document.querySelector('.top')?.classList.toggle('stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const links = [...document.querySelectorAll('.top nav a')];
    const spy = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.toggleAttribute('aria-current', l.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(el => spy.observe(el));
    let reveal;
    if (!reduce && 'IntersectionObserver' in window) {
      const items = [...document.querySelectorAll('.section > *, .project, .skill-grid > article, .more > article')];
      items.forEach((el, i) => { el.setAttribute('data-reveal', ''); el.style.setProperty('--d', (i % 3) * 70 + 'ms'); });
      root.classList.add('js');
      reveal = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
      }), { threshold: 0.12 });
      items.forEach(el => reveal.observe(el));
    }
    return () => { window.removeEventListener('scroll', onScroll); spy.disconnect(); reveal?.disconnect(); };
  }, []);
}

export function App() {
  useMotion();
  return <>
    <div id="progress" className="progress" aria-hidden="true" />
    <a className="skip" href="#main">Skip to content</a>
    <header className="top">
      <a className="wordmark" href="#top" aria-label="Aman Verma home">AV<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
    </header>
    <main id="main" tabIndex="-1" className="wrap">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div>
          <p className="kicker hero-label"><span aria-hidden="true" /> Full-stack AI developer</p>
          <h1 id="hero-title">Aman<span> Verma.</span></h1>
          <p className="lede">I build AI apps from the API and model pipeline to the screen people actually use.</p>
          <p className="meta">B.Tech Computer Science, K.R. Mangalam University · CGPA 8.5 · 150+ LeetCode problems</p>
          <div className="actions"><a className="primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a><a className="secondary" href="https://github.com/Aman-Code31">GitHub <span aria-hidden="true">↗</span></a></div>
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
        <h2 id="education-title">Education &amp; credentials</h2>
        <div className="more">
          <article><h3>K.R. Mangalam University</h3><p>B.Tech, Computer Science Engineering · 2024–present · CGPA 8.5</p><p>Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, Web Development, Operating Systems.</p><h3>Kamal Model Sr. Sec. School</h3><p>Class XII (CBSE) · 2023 · 87%</p></article>
          <article><h3>Certifications &amp; practice</h3><ul className="credentials"><li>Microsoft Azure Fundamentals (AZ-900), 2025</li><li>Complete Data Science AI Bootcamp, Udemy, 2026</li><li>150+ LeetCode problems solved</li></ul></article>
        </div>
      </section>
      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Let's connect.</h2><a className="secondary" href="https://github.com/Aman-Code31">Aman-Code31 on GitHub ↗</a>
      </section>
    </main>
    <footer className="wrap foot"><span>© 2026 Aman Verma</span></footer>
  </>;
}
