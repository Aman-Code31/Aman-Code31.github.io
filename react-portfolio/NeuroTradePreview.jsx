import React from 'react';

const history = [100, 103, 102, 105];
const headline = 'Company raises full-year revenue outlook';

function PriceHistory() {
  const points = history.map((value, i) => [32 + 76 * i, 88 - (value - 100) * 12]);
  return (
    <div className="market-history">
      <p className="demo-label">Illustrative price history</p>
      <svg viewBox="0 0 292 108" aria-hidden="true" focusable="false">
        {[28, 58, 88].map(y => <path key={y} d={`M18 ${y}H275`} stroke="#bdc8e6" />)}
        <polyline points={points.map(pair => pair.join(',')).join(' ')} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        {points.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="4" fill="currentColor" /><text x={x} y={y - 9} textAnchor="middle">{history[i]}</text></g>)}
      </svg>
    </div>
  );
}

function NewsSample() {
  return <div className="market-history market-headline"><p className="demo-label">Fictional headline</p><p>“{headline}”</p></div>;
}

export function NeuroTradePreview({ active }) {
  return (
    <figure className="market-demo">
      <figcaption><span>NeuroTrade research desk</span><small>Synthetic example</small></figcaption>
      {active === 0 && <PriceHistory />}
      {active === 1 && <NewsSample />}
      {active === 2 && <div className="market-summary">
        <div><p className="demo-label">LSTM forecast</p><p>Historical prices feed the forecast; this preview does not run the model.</p></div>
        <div><p className="demo-label">FinBERT sentiment</p><p>Headlines are analyzed separately from prices.</p></div>
      </div>}
    </figure>
  );
}
