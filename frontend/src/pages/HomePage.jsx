import { useEffect, useState } from 'react';
import api from '../services/api';

export default function HomePage() {
  const [health, setHealth] = useState({ status: 'loading', message: 'Checking backend...' });

  useEffect(() => {
    let active = true;

    api
      .get('/health/')
      .then(({ data }) => {
        if (!active) return;
        setHealth({
          status: 'ok',
          message: data?.message || 'Backend is healthy',
        });
      })
      .catch(() => {
        if (!active) return;
        setHealth({
          status: 'error',
          message: 'Backend unreachable (start Django on port 8000)',
        });
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section>
      <h1>KHUJE DAO AI</h1>
      <p>AI Powered Lost and Found Platform.</p>

      <div className="status-card">
        <h2>System Status</h2>
        <span className={`status-badge ${health.status}`}>{health.message}</span>
      </div>
    </section>
  );
}
