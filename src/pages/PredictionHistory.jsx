import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function PredictionHistory() {
  const { user } = useAuth();
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    api.getPredictionHistory(user.id)
      .then((res) => setPredictions(res.predictions || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) return <div className="container">Loading prediction history...</div>;

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '1.25rem' }}>Prediction History</h1>
      <div className="card">
        {predictions.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>No predictions yet. Go to Predict to run your first stock forecast.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Signal / Trend</th>
                <th>Confidence</th>
                <th>Model</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {predictions.map((p) => {
                const sym = p.stock_symbol || p.symbol || '—';
                const rawSig = p.predicted_signal || p.signal || 'NEUTRAL';
                const trend = rawSig === 'BUY' ? 'BULLISH' : rawSig === 'SELL' ? 'BEARISH' : rawSig === 'HOLD' ? 'NEUTRAL' : rawSig;
                return (
                <tr key={p.id}>
                  <td style={{ fontWeight: 700 }}>{sym}</td>
                  <td>
                    <span className={`badge ${trend === 'BULLISH' ? 'badge-bullish' : trend === 'BEARISH' ? 'badge-bearish' : 'badge-neutral'}`}>
                      {trend}
                    </span>
                  </td>
                  <td>{p.confidence}%</td>
                  <td>{p.model_used}</td>
                  <td style={{ color: 'var(--muted)' }}>{p.created_at}</td>
                </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
