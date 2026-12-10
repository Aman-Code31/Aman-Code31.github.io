import React, { useState } from 'react';
import content from './content.json';
import { MockStarPreview } from './MockStarPreview.jsx';
import { NeuroTradePreview } from './NeuroTradePreview.jsx';

function ProjectCard({ project, number }) {
  const [active, setActive] = useState(0);
  return (
    <article className={'project ' + project.id} id={project.id} tabIndex="-1" aria-labelledby={project.id + '-title'}>
      <div className="project-heading"><span className="kicker">{project.type}</span><span className="number">{number}</span></div>
      <h3 id={project.id + '-title'}>{project.name}</h3>
      <p>{project.intro}</p>
      <p className="role">{project.role}{project.id === 'mockstar' && <> <a href="https://github.com/aryanassit/MOCKSTAR#-team">Team credits</a>.</>}</p>
      {project.id === 'mockstar' && <p className="shipped"><span className="kicker">What I shipped</span><a href="https://github.com/aryanassit/MOCKSTAR/pull/4">Added the retrieval-augmented chatbot <span aria-hidden="true">↗</span></a></p>}
      <div className="preview">
        <div className="preview-head">
          <p className="kicker">Example workflow</p>
          <span className="preview-count" aria-hidden="true">{active + 1} / {project.steps.length}</span>
        </div>
        <div className="step-list" role="group" aria-label={project.name + ' workflow steps'}>
          {project.steps.map(([label], i) => (
            <button key={label} type="button" aria-pressed={i === active} aria-controls={project.id + '-detail'} onClick={() => setActive(i)}>{label}</button>
          ))}
        </div>
        <div id={project.id + '-detail'} className="step-detail" aria-live="polite" aria-atomic="true">
          <span key={active} className="step-copy"><strong>{project.steps[active][0]}.</strong> {project.steps[active][1]}</span>
          {project.id === 'mockstar' && <MockStarPreview active={active} />}
          {project.id === 'neurotrade' && <NeuroTradePreview active={active} />}
        </div>
        <button className="advance-step" type="button" aria-label={(active + 1 === project.steps.length ? 'Restart ' : 'Next step in ') + project.name + ' workflow'} onClick={() => setActive(i => (i + 1) % project.steps.length)}>
          {active + 1 === project.steps.length ? 'Start over' : 'Next step'} <span aria-hidden="true">{active + 1 === project.steps.length ? '↺' : '→'}</span>
        </button>
      </div>
      <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <a className="project-link" href={project.url}>View {project.name} on GitHub <span aria-hidden="true">↗</span></a>
    </article>
  );
}

export function App() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="wrap top">
      <a className="wordmark" href="#top" aria-label="Aman Verma home">AV<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#projects">Work</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
    </header>
    <main id="main" tabIndex="-1" className="wrap">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div>
          <p className="kicker hero-label"><span aria-hidden="true" /> Full-stack AI developer</p>
          <h1 id="hero-title">Aman<span> Verma.</span></h1>
          <p className="lede">I build AI apps from the API and model pipeline to the screen people actually use.</p>
          <div className="actions"><a className="primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a><a className="secondary" href="https://github.com/Aman-Code31">GitHub <span aria-hidden="true">↗</span></a></div>
        </div>
        <aside className="hero-note" aria-labelledby="hero-note-title">
          <p className="kicker hero-panel-label">How I build <span aria-hidden="true">↘</span></p>
          <h2 id="hero-note-title">From input<br /> to insight.</h2>
          <ol className="hero-pipeline">
            <li><span aria-hidden="true">01</span><strong>Interface</strong><small>React · Next.js</small></li>
            <li><span aria-hidden="true">02</span><strong>API &amp; data</strong><small>FastAPI · Supabase</small></li>
            <li><span aria-hidden="true">03</span><strong>Model layer</strong><small>Gemini · LSTM · FinBERT</small></li>
          </ol>
          <p className="hero-panel-caption">B.Tech Computer Science · K.R. Mangalam University</p>
        </aside>
      </section>
      <section id="projects" className="section" aria-labelledby="projects-title">
        <div className="section-intro">
          <div><p className="kicker section-label">01 / Case studies</p><h2 id="projects-title">Selected work</h2></div>
          <p>Two projects built around very different inputs: interview recordings and market data.</p>
        </div>
        <nav className="project-index" aria-label="Jump to a project">
          {content.projects.map(project => <a key={project.id} href={'#' + project.id}>{project.name} <span aria-hidden="true">↓</span></a>)}
          <a href="#osim">OSim <span aria-hidden="true">↓</span></a>
          <a href="#safetalk">SafeTalk <span aria-hidden="true">↓</span></a>
        </nav>
        <div className="grid">{content.projects.map((project, i) => <ProjectCard project={project} key={project.id} number={String(i+1).padStart(2,'0')} />)}</div>
        <div className="more">
          <article id="osim" tabIndex="-1" aria-labelledby="osim-title">
            <p className="kicker">Systems</p><h3 id="osim-title">OSim</h3>
            <p>Python and Bash simulator for CPU scheduling, memory, deadlocks, and storage.</p>
            <figure className="fifo-example">
              <figcaption className="kicker">FIFO · same page sequence</figcaption>
              <dl className="fifo-results">
                <div><dt>3 frames</dt><dd><strong>9</strong> page faults</dd></div>
                <div><dt>4 frames</dt><dd><strong>10</strong> page faults</dd></div>
              </dl>
              <p>With FIFO, adding a frame can cause more page faults. This is Belady’s anomaly.</p>
              <a href="https://github.com/Aman-Code31/OS_LAB_Project/blob/main/data/memory.json">See the sample data <span aria-hidden="true">↗</span></a>
            </figure>
            <a href="https://github.com/Aman-Code31/OS_LAB_Project">View OSim on GitHub <span aria-hidden="true">↗</span></a>
          </article>
          <article id="safetalk" tabIndex="-1" aria-labelledby="safetalk-title"><p className="kicker">Earlier work</p><h3 id="safetalk-title">SafeTalk</h3><p>A women’s safety project exploring SOS alerts and location sharing with trusted contacts.</p></article>
        </div>
      </section>
      <section id="skills" className="section" aria-labelledby="skills-title">
        <p className="kicker section-label">02 / Toolkit</p><h2 id="skills-title">Technical skills</h2>
        <div className="skill-grid">{Object.entries(content.groups).map(([group, skills]) => <article key={group}><h3>{group}</h3><ul className="tags">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div>
      </section>
      <section id="education" className="section" aria-labelledby="education-title">
        <p className="kicker section-label">03 / Background</p><h2 id="education-title">Education &amp; credentials</h2>
        <div className="more">
          <article><h3>K.R. Mangalam University</h3><p>B.Tech, Computer Science Engineering · 2024–present · CGPA 8.5</p><p>Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, Web Development, Operating Systems.</p><h3>Kamal Model Sr. Sec. School</h3><p>Class XII (CBSE) · 2023 · 87%</p></article>
          <article><h3>Certifications &amp; practice</h3><ul className="credentials"><li>Microsoft Azure Fundamentals (AZ-900), 2025</li><li>Complete Data Science AI Bootcamp, Udemy, 2026</li><li>150+ LeetCode problems solved</li></ul></article>
        </div>
      </section>
      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <p className="kicker section-label">04 / Contact</p><h2 id="contact-title">Let's connect.</h2><a className="secondary" href="https://github.com/Aman-Code31">Aman-Code31 on GitHub ↗</a>
      </section>
    </main>
    <footer className="wrap foot"><span>© 2026 Aman Verma</span><span>Design references: <a href="https://github.com/emmabostian/developer-portfolios">Developer Portfolios</a> · <a href="https://brittanychiang.com/#projects">Brittany Chiang</a></span></footer>
  </>;
}
