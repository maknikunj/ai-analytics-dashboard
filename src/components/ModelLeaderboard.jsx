import React from 'react';

const models = [
  { name: 'v3.2', accuracy: 94.7, f1: 0.921, latency: '38ms', current: true },
  { name: 'v3.1', accuracy: 92.3, f1: 0.902, latency: '41ms', current: false },
  { name: 'v3.0', accuracy: 89.8, f1: 0.878, latency: '45ms', current: false },
  { name: 'v2.5', accuracy: 85.4, f1: 0.845, latency: '52ms', current: false },
  { name: 'v2.0', accuracy: 78.1, f1: 0.791, latency: '60ms', current: false },
];

const barColors = ['#7c6aff', '#3ecf8e', '#60a5fa', '#fbbf24', '#9b99aa'];

export default function ModelLeaderboard() {
  return (
    <div style={{ background: '#16151a', border: '1px solid #2a2833', borderRadius: '14px', padding: '22px 24px' }}>
      <p style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: '600', color: '#f0eeff', marginBottom: '4px' }}>
        Model leaderboard
      </p>
      <p style={{ fontSize: '12px', color: '#7c7a8a', marginBottom: '20px' }}>Accuracy comparison across versions</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {models.map((m, i) => (
          <div key={m.name}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '13px', fontWeight: '600', color: '#f0eeff' }}>{m.name}</span>
                {m.current && (
                  <span style={{ fontSize: '10px', fontWeight: '600', background: 'rgba(62,207,142,0.15)', color: '#3ecf8e', padding: '2px 7px', borderRadius: '20px' }}>
                    current
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#7c7a8a' }}>
                <span>F1: <strong style={{ color: '#c2bfd4' }}>{m.f1}</strong></span>
                <span>⚡ {m.latency}</span>
                <strong style={{ color: '#f0eeff' }}>{m.accuracy}%</strong>
              </div>
            </div>
            <div style={{ height: '5px', background: '#23222c', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${m.accuracy}%`, background: barColors[i], borderRadius: '3px', transition: 'width 0.8s ease' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
