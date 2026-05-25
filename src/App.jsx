import React, { useState, useEffect } from 'react';
import MetricCard from './components/MetricCard';
import AccuracyChart from './components/AccuracyChart';
import LossChart from './components/LossChart';
import PredictionPieChart from './components/PredictionPieChart';
import ModelLeaderboard from './components/ModelLeaderboard';

const styles = {
  app: {
    minHeight: '100vh',
    background: '#0c0c0f',
    padding: '32px 24px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: '32px',
    flexWrap: 'wrap',
    gap: '12px',
  },
  titleBlock: {},
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: '26px',
    fontWeight: '700',
    color: '#f0eeff',
    margin: 0,
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '14px',
    color: '#7c7a8a',
    marginTop: '4px',
  },
  liveBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    fontWeight: '600',
    background: 'rgba(62,207,142,0.12)',
    color: '#3ecf8e',
    padding: '6px 14px',
    borderRadius: '20px',
    border: '1px solid rgba(62,207,142,0.25)',
  },
  liveDot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: '#3ecf8e',
    animation: 'pulse 2s infinite',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '14px',
    marginBottom: '20px',
  },
  chartsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '14px',
    marginBottom: '20px',
  },
  bottomRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '14px',
    marginBottom: '20px',
  },
  footer: {
    marginTop: '24px',
    paddingTop: '20px',
    borderTop: '1px solid #1e1c26',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
  },
  footerText: {
    fontSize: '12px',
    color: '#4a4858',
  },
  footerLink: {
    fontSize: '12px',
    color: '#7c6aff',
    textDecoration: 'none',
  },
};

function useLiveClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return time.toLocaleTimeString();
}

export default function App() {
  const time = useLiveClock();

  return (
    <>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>

      <div style={styles.app}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.titleBlock}>
            <h1 style={styles.title}>🧠 AI Model Analytics</h1>
            <p style={styles.subtitle}>Real-time performance dashboard · Updated at {time}</p>
          </div>
          <span style={styles.liveBadge}>
            <span style={styles.liveDot} />
            Live
          </span>
        </div>

        {/* Metric cards */}
        <div style={styles.metricsGrid}>
          <MetricCard icon="🎯" label="Model Accuracy"    value="94.7%"  delta="+2.1% this week"    deltaType="up"   accentColor="#7c6aff" />
          <MetricCard icon="📊" label="Total Predictions" value="1.24M"  delta="+18k today"         deltaType="up"   accentColor="#3ecf8e" />
          <MetricCard icon="⚡" label="Avg Latency"       value="38ms"   delta="−5ms improved"      deltaType="up"   accentColor="#60a5fa" />
          <MetricCard icon="🏆" label="F1 Score"          value="0.921"  delta="+0.013 this epoch"  deltaType="up"   accentColor="#fbbf24" />
        </div>

        {/* Charts row */}
        <div style={styles.chartsRow}>
          <AccuracyChart />
          <LossChart />
        </div>

        {/* Bottom row */}
        <div style={styles.bottomRow}>
          <PredictionPieChart />
          <ModelLeaderboard />
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <span style={styles.footerText}>Built with React + Recharts · AI Analytics Dashboard</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            style={styles.footerLink}
          >
            View on GitHub →
          </a>
        </div>

      </div>
    </>
  );
}
