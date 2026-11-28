import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Wallet, Activity, ArrowUpRight } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [stocks, setStocks] = useState([]);
  const [wallet, setWallet] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [sRes, wRes, hRes] = await Promise.all([
          api.getStocks(),
          api.getWallet(user.id),
          api.getPredictionHistory(user.id),
        ]);
        setStocks(sRes.stocks || []);
        setWallet(wRes.wallet || wRes);
        setHistory((hRes.predictions || []).slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    if (user) load();
  }, [user]);

  if (loading) return <div className="container">Loading dashboard...</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700 }}>Welcome, {user?.name || 'Trader'}</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>Stock Market Overview & ML Forecasting</p>
        </div>
        <Link to="/predict" className="btn btn-primary">
          New Stock Prediction <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
            <span>Tracked Stocks</span>
            <TrendingUp size={18} color="var(--primary)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{stocks.length}</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
            <span>Recent Predictions</span>
            <Activity size={18} color="var(--bullish)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{history.length}</div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
            <span>Wallet Balance</span>
            <Wallet size={18} color="var(--neutral)" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>₹{wallet?.balance ?? 0}</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Live Market Watchlist</h3>
        <table>
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Company</th>
              <th>Current Price</th>
              <th>Previous Close</th>
              <th>Change</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((s) => {
              const diff = s.previous_price ? ((s.price - s.previous_price) / s.previous_price) * 100 : 0;
              const badgeCls = diff > 0.4 ? 'badge-bullish' : diff < -0.4 ? 'badge-bearish' : 'badge-neutral';
              return (
              <tr key={s.id}>
                <td style={{ fontWeight: 700 }}>{s.symbol}</td>
                <td>{s.name || s.company_name}</td>
                <td style={{ fontWeight: 600 }}>₹{s.price}</td>
                <td style={{ color: 'var(--muted)' }}>₹{s.previous_price}</td>
                <td>
                  <span className={`badge ${badgeCls}`}>
                    {diff >= 0 ? '+' : ''}{diff.toFixed(2)}%
                  </span>
                </td>
                <td>
                  <Link to={`/predict?stock=${s.id}`} className="btn btn-outline" style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem' }}>
                    Predict
                  </Link>
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
