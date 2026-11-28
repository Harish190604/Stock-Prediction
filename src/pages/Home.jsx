import React from 'react';
import { TrendingUp, Cpu, LineChart, ShieldCheck, Layers, BarChart3 } from 'lucide-react';

export default function Home() {
  const symbols = [
    'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'NVDA', 'META', 'NFLX',
    'RELIANCE', 'TCS', 'HDFCBANK', 'ICICIBANK', 'INFY', 'BHARTIARTL', 'SBIN', 'TATAMOTORS',
  ];

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.5rem' }}>
        <span className="badge badge-bullish" style={{ marginBottom: '1rem' }}>
          ML-Powered Stock Market Forecasting
        </span>
        <h1 style={{ fontSize: '2.65rem', fontWeight: 800, lineHeight: 1.15, marginBottom: '1rem' }}>
          Predict Stock Market Prices with Machine Learning
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '1.08rem' }}>
          Analyze real-time stock indicators, forecast next-day closing prices using Random Forest, XGBoost, and Ensemble regressors, and track 7-day market trajectories in one clean React dashboard.
        </p>
      </div>

      {/* Key Platform Metrics */}
      <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
        <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>16</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>Tracked Global & Indian Stocks</div>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)' }}>5,000+</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>Training Market Rows</div>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--bullish)' }}>95.4%</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>Ensemble Model Confidence</div>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '1.25rem' }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--neutral)' }}>7-Day</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 600 }}>Multi-Horizon Forecast</div>
        </div>
      </div>

      {/* Core Capabilities */}
      <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
        <div className="card">
          <Cpu size={28} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Ensemble & Dual ML Regressors</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
            Compare next-day stock price forecasts from Random Forest (R² 0.9999), XGBoost (R² 0.9990), and an Ensemble blend.
          </p>
        </div>
        <div className="card">
          <LineChart size={28} color="var(--bullish)" style={{ marginBottom: '0.75rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Technical Indicators</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
            Automatic calculation of RSI, MACD, SMA-20, SMA-50, Bollinger Support/Resistance levels, volatility, and sentiment scores.
          </p>
        </div>
        <div className="card">
          <TrendingUp size={28} color="var(--neutral)" style={{ marginBottom: '0.75rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>7-Day Trajectory & Risk Bands</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
            Visualize multi-day price projections with volatility-adjusted upper and lower confidence intervals and Bullish/Bearish/Neutral trends.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '1.25rem' }}>How StockPulse AI Works</h2>
        <div className="grid-3">
          <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
            <Layers size={22} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ marginBottom: '0.25rem' }}>1. Select Stock & Model</h4>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>
                Choose from 16 tracked equities and pick Ensemble, Random Forest, or XGBoost.
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
            <BarChart3 size={22} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ marginBottom: '0.25rem' }}>2. Feature Extraction</h4>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>
                The backend computes RSI, MACD, moving averages, and Bollinger Bands in real time.
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
            <ShieldCheck size={22} color="var(--bullish)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ marginBottom: '0.25rem' }}>3. Forecast & History</h4>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>
                View next-day target price, 7-day trajectory chart, and saved prediction history.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Supported Stocks */}
      <div className="card">
        <h3 style={{ marginBottom: '0.75rem' }}>Supported Market Coverage</h3>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Trained on historical OHLCV and technical indicator data across major US and Indian equities:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {symbols.map((sym) => (
            <span key={sym} className="badge" style={{ background: '#f0fdfa', color: '#0f766e', border: '1px solid rgba(15, 118, 110, 0.2)' }}>
              {sym}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
