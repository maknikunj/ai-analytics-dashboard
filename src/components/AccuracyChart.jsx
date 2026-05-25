import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from 'recharts';

const data = [
  { epoch: 'E1',  train: 72, val: 68 },
  { epoch: 'E2',  train: 78, val: 74 },
  { epoch: 'E3',  train: 82, val: 79 },
  { epoch: 'E4',  train: 86, val: 83 },
  { epoch: 'E5',  train: 89, val: 87 },
  { epoch: 'E6',  train: 91, val: 89 },
  { epoch: 'E7',  train: 93, val: 91 },
  { epoch: 'E8',  train: 95, val: 92 },
  { epoch: 'E9',  train: 96, val: 93 },
  { epoch: 'E10', train: 97, val: 93 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#1e1c26', border: '1px solid #2e2c3a', borderRadius: '10px', padding: '10px 14px', fontSize: '13px' }}>
      <p style={{ color: '#9b99aa', marginBottom: '6px' }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color, margin: '2px 0' }}>
          {p.name === 'train' ? 'Train' : 'Validation'}: <strong>{p.value}%</strong>
        </p>
      ))}
    </div>
  );
};

export default function AccuracyChart() {
  return (
    <div style={{ background: '#16151a', border: '1px solid #2a2833', borderRadius: '14px', padding: '22px 24px' }}>
      <p style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: '600', color: '#f0eeff', marginBottom: '4px' }}>
        Accuracy over training epochs
      </p>
      <p style={{ fontSize: '12px', color: '#7c7a8a', marginBottom: '20px' }}>Train vs validation accuracy (%)</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#23222c" />
          <XAxis dataKey="epoch" tick={{ fill: '#6b6980', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis domain={[60, 100]} tick={{ fill: '#6b6980', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={name => <span style={{ fontSize: '12px', color: '#9b99aa' }}>{name === 'train' ? 'Train' : 'Validation'}</span>}
            iconType="circle" iconSize={8}
          />
          <Line type="monotone" dataKey="train" stroke="#7c6aff" strokeWidth={2.5} dot={{ r: 3, fill: '#7c6aff' }} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="val" stroke="#3ecf8e" strokeWidth={2.5} strokeDasharray="5 3" dot={{ r: 3, fill: '#3ecf8e' }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
