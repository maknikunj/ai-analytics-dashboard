import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Positive',   value: 38, color: '#3ecf8e' },
  { name: 'Neutral',    value: 24, color: '#7c6aff' },
  { name: 'Negative',   value: 18, color: '#f87171' },
  { name: 'Uncertain',  value: 12, color: '#fbbf24' },
  { name: 'Flagged',    value: 8,  color: '#60a5fa' },
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{ background: '#1e1c26', border: '1px solid #2e2c3a', borderRadius: '10px', padding: '10px 14px', fontSize: '13px' }}>
      <p style={{ color: d.payload.color, fontWeight: '600' }}>{d.name}</p>
      <p style={{ color: '#9b99aa', marginTop: '3px' }}>{d.value}% of predictions</p>
    </div>
  );
};

export default function PredictionPieChart() {
  const [active, setActive] = useState(null);

  return (
    <div style={{ background: '#16151a', border: '1px solid #2a2833', borderRadius: '14px', padding: '22px 24px' }}>
      <p style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: '600', color: '#f0eeff', marginBottom: '4px' }}>
        Predictions by category
      </p>
      <p style={{ fontSize: '12px', color: '#7c7a8a', marginBottom: '16px' }}>Distribution across 5 classes</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <ResponsiveContainer width={180} height={180}>
          <PieChart>
            <Pie
              data={data}
              cx="50%" cy="50%"
              innerRadius={52} outerRadius={80}
              paddingAngle={3}
              dataKey="value"
              onMouseEnter={(_, i) => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              {data.map((entry, i) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                  opacity={active === null || active === i ? 1 : 0.35}
                  stroke="none"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
          {data.map((d, i) => (
            <div
              key={d.name}
              style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: active === null || active === i ? 1 : 0.4, transition: 'opacity 0.15s', cursor: 'default' }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: d.color, flexShrink: 0 }} />
              <span style={{ fontSize: '13px', color: '#c2bfd4', flex: 1 }}>{d.name}</span>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#f0eeff' }}>{d.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
