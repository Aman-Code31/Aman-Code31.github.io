import React from 'react';

const samples = [
  { label: 'Résumé excerpt', title: 'Python API project', note: 'Built a REST API for a campus book exchange.' },
  { label: 'Practice question', title: '“How did you decide what errors your API should return?”', note: 'The question is based on the sample résumé.' },
  { label: 'Post-recording feedback', title: 'Explain one error case in more detail.', note: 'Example coaching note. Eye contact and posture are reported separately.' }
];

export function MockStarPreview({ active }) {
  const { label, title, note } = samples[active];
  return (
    <figure className="interview-demo">
      <figcaption><span className="interview-mark" aria-hidden="true">M</span><span>MockStar studio</span><small>Fictional example</small></figcaption>
      <div className="interview-sheet">
        <p className="demo-label">{label}</p>
        <p className="interview-title">{title}</p>
        <p>{note}</p>
      </div>
    </figure>
  );
}
