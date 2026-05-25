import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from 'recharts';

const data = [
  { epoch: 'E1',  train: 1.80, val: 1.90 },
  { epoch: 'E2',  train: 1.50, val: 1.60 },
  { epoch: 'E3',  train: 1.20, val: 1.30 },
  { epoch: 'E4',  train: 0.95, val: 1.02 },
  { epoch: 'E5',  train: 0.72, val: 0.78 },
  { epoch: 'E6',  train: 0.55, val: 0.61 },
  { epoch: 'E7',  train: 0.42, val: 0.48 },
  { epoch: 'E8',  train: 0.31, val: 0.38 },
  { epoch: 'E9',  train: 0.24, val: 0.32 },
  { epoch: 'E10', train: 0.19, val: 0.28 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#1e1c26', border: '1px solid #2e2c3a', borderRadius: '10px', padding: '10px 14px', fontSize: '13px' }}>
      <p style={{ color: '#9b99aa', marginBottom: '6px' }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color, margin: '2px 0' }}>
          {p.name === 'train' ? 'Train' : 'Validation'}: <strong>{p.value.toFixed(2)}</strong>
        </p>
      ))}
    </div>
  );
};

export default function LossChart() {
  return (
    <div style={{ background: '#16151a', border: '1px solid #2a2833', borderRadius: '14px', padding: '22px 24px' }}>
      <p style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: '600', color: '#f0eeff', marginBottom: '4px' }}>
        Loss curve
      </p>
      <p style={{ fontSize: '12px', color: '#7c7a8a', marginBottom: '20px' }}>Cross-entropy loss per epoch</p>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <defs>
            <linearGradient id="trainGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f87171" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="valGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.12} />
              <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#23222c" />
          <XAxis dataKey="epoch" tick={{ fill: '#6b6980', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b6980', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={name => <span style={{ fontSize: '12px', color: '#9b99aa' }}>{name === 'train' ? 'Train' : 'Validation'}</span>}
            iconType="circle" iconSize={8}
          />
          <Area type="monotone" dataKey="train" stroke="#f87171" strokeWidth={2.5} fill="url(#trainGrad)" dot={false} />
          <Area type="monotone" dataKey="val" stroke="#fbbf24" strokeWidth={2.5} strokeDasharray="5 3" fill="url(#valGrad)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
