import React from 'react';

const samples = [
  { label: 'Résumé excerpt', title: 'Python API project', note: 'Built a REST API for a campus book exchange.' },
  { label: 'Practice question', title: '“How did you decide what errors your API should return?”', note: 'The question is based on the sample résumé.' },
  { label: 'Post-recording feedback', title: 'Explain one error case in more detail.', note: 'Example coaching note. Eye contact and posture are reported separately.' }
];

export function MockStarPreview({ active }) {
  const sample = samples[active];
  return (
    <figure className="interview-demo">
      <figcaption><span className="interview-mark" aria-hidden="true">M</span><span>MockStar studio</span><small>Fictional example</small></figcaption>
      {sample ? (
        <div className="interview-sheet">
          <p className="demo-label">{sample.label}</p>
          <p className="interview-title">{sample.title}</p>
          <p>{sample.note}</p>
        </div>
      ) : (
        <ol className="coach-thread" aria-label="Example coaching exchange">
          <li><p className="demo-label">Candidate</p><p>What should I improve in my API answer?</p></li>
          <li><p className="demo-label">MockStar coach</p><p>Your feedback says to explain one error case in more detail. Try describing what triggers it and how the API responds.</p></li>
        </ol>
      )}
    </figure>
  );
}
