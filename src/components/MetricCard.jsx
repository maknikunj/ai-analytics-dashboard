import React from 'react';

const styles = {
  card: {
    background: '#16151a',
    border: '1px solid #2a2833',
    borderRadius: '14px',
    padding: '20px 22px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    transition: 'border-color 0.2s',
  },
  icon: {
    fontSize: '22px',
    marginBottom: '4px',
    display: 'block',
  },
  label: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '12px',
    fontWeight: '400',
    color: '#7c7a8a',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  value: {
    fontFamily: "'Syne', sans-serif",
    fontSize: '28px',
    fontWeight: '700',
    color: '#f0eeff',
    lineHeight: 1,
  },
  delta: {
    fontSize: '12px',
    fontWeight: '500',
    marginTop: '2px',
  },
};

export default function MetricCard({ icon, label, value, delta, deltaType = 'up', accentColor = '#7c6aff' }) {
  const deltaColor = deltaType === 'up' ? '#3ecf8e' : '#f87171';
  const deltaArrow = deltaType === 'up' ? '↑' : '↓';

  return (
    <div style={{ ...styles.card, borderTop: `2px solid ${accentColor}` }}>
      <span style={styles.icon}>{icon}</span>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
      {delta && (
        <span style={{ ...styles.delta, color: deltaColor }}>
          {deltaArrow} {delta}
        </span>
      )}
    </div>
  );
}
