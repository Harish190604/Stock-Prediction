import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Cpu, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function StockPredict() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [stocks, setStocks] = useState([]);
  const [selectedStock, setSelectedStock] = useState(searchParams.get('stock') || '');
  const [modelType, setModelType] = useState('RandomForest');
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getStocks().then((res) => {
      const list = res.stocks || [];
      setStocks(list);
      if (!selectedStock && list.length > 0) {
        setSelectedStock(String(list[0].id));
      }
    }).catch((err) => setError(err.message));
  }, []);

  const handlePredict = async (e) => {
    e.preventDefault();
    if (!selectedStock) return;
    setLoading(true);
    setError('');
    try {
      const res = await api.predictStock(user.id, Number(selectedStock), modelType);
      setPrediction(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const trendBadge = (trend) => {
    if (trend === 'BULLISH') return <span className="badge badge-bullish"><TrendingUp size={14} /> BULLISH</span>;
    if (trend === 'BEARISH') return <span className="badge badge-bearish"><TrendingDown size={14} /> BEARISH</span>;
    return <span className="badge badge-neutral"><Minus size={14} /> NEUTRAL</span>;
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '0.35rem' }}>Stock Market Price Predictor</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
        Select a stock and ML regressor to forecast next-day closing price and market trend.
      </p>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={18} color="var(--primary)" /> Prediction Parameters
          </h3>
          {error && (
            <div style={{ background: 'var(--bearish-bg)', color: 'var(--bearish)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.88rem' }}>
              {error}
            </div>
          )}
          <form onSubmit={handlePredict} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Select Stock</label>
              <select className="select" value={selectedStock} onChange={(e) => setSelectedStock(e.target.value)}>
                {stocks.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.symbol} — {s.name || s.company_name} (₹{s.price})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>ML Model</label>
              <select className="select" value={modelType} onChange={(e) => setModelType(e.target.value)}>
                <option value="Ensemble">Ensemble (RF + XGBoost — 95.4%)</option>
                <option value="RandomForest">Random Forest Regressor (R² 0.9999)</option>
                <option value="XGBoost">XGBoost Regressor (R² 0.9990)</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Running ML Forecast...' : 'Predict Next-Day Price'}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Forecast Result</h3>
          {!prediction ? (
            <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
              Run a prediction to view the forecasted stock price, expected change, and technical indicators.
            </p>
          ) : (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{prediction.stock?.symbol} Predicted Close</div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>
                    ₹{prediction.predicted_price}
                  </div>
                </div>
                {trendBadge(prediction.market_trend)}
              </div>

              <div className="grid-2" style={{ gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Current Price</div>
                  <div style={{ fontWeight: 700 }}>₹{prediction.stock?.price}</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Expected Change</div>
                  <div style={{ fontWeight: 700, color: prediction.price_change >= 0 ? 'var(--bullish)' : 'var(--bearish)' }}>
                    {prediction.price_change >= 0 ? '+' : ''}₹{prediction.price_change} ({prediction.price_change_pct}%)
                  </div>
                </div>
                <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Confidence</div>
                  <div style={{ fontWeight: 700 }}>{prediction.confidence}%</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Model Used</div>
                  <div style={{ fontWeight: 700 }}>{prediction.model_used}</div>
                </div>
              </div>

              {prediction.indicators && (
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--muted)', marginBottom: '0.5rem' }}>Technical Indicators & Risk Levels</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.82rem' }}>
                    <span className="badge" style={{ background: '#f1f5f9' }}>RSI: {prediction.indicators.rsi}</span>
                    <span className="badge" style={{ background: '#f1f5f9' }}>MACD: {prediction.indicators.macd}</span>
                    <span className="badge" style={{ background: '#f1f5f9' }}>SMA-20: ₹{prediction.indicators.sma_20}</span>
                    <span className="badge" style={{ background: '#f1f5f9' }}>SMA-50: ₹{prediction.indicators.sma_50}</span>
                    <span className="badge" style={{ background: '#f1f5f9' }}>Volatility: {prediction.indicators.volatility}%</span>
                    <span className="badge" style={{ background: '#f1f5f9' }}>Support: ₹{prediction.indicators.bollinger_lower}</span>
                    <span className="badge" style={{ background: '#f1f5f9' }}>Resistance: ₹{prediction.indicators.bollinger_upper}</span>
                  </div>
                </div>
              )}

              {prediction.ai_explanation && (
                <div style={{ marginTop: '1.15rem', padding: '0.9rem 1rem', borderRadius: '10px', background: '#f0fdfa', border: '1px solid rgba(15, 118, 110, 0.2)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f766e', marginBottom: '0.35rem' }}>
                    AI Market Explanation
                  </div>
                  <p style={{ fontSize: '0.88rem', color: '#1e293b', lineHeight: 1.55 }}>
                    {prediction.ai_explanation}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {prediction?.forecast_7d?.length > 0 && (() => {
        const pts = prediction.forecast_7d;
        const allVals = pts.flatMap((p) => [p.lower_bound, p.upper_bound]);
        const minV = Math.min(...allVals);
        const maxV = Math.max(...allVals);
        const range = maxV - minV || 1;
        const w = 640;
        const h = 160;
        const pad = 20;
        const xFor = (i) => pad + (i / (pts.length - 1)) * (w - pad * 2);
        const yFor = (v) => h - pad - ((v - minV) / range) * (h - pad * 2);
        const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(p.predicted_price)}`).join(' ');
        const areaPath =
          pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(p.upper_bound)}`).join(' ') +
          ' ' +
          [...pts].reverse().map((p, i) => `L ${xFor(pts.length - 1 - i)} ${yFor(p.lower_bound)}`).join(' ') +
          ' Z';

        return (
        <div className="card" style={{ marginTop: '1.5rem' }}>
          <h3 style={{ marginBottom: '0.35rem' }}>7-Day Price Trajectory & Confidence Band</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Iterative multi-day forecast with volatility-adjusted upper and lower confidence bounds.
          </p>
          <div style={{ marginBottom: '1.25rem', background: '#f8fafc', borderRadius: '10px', padding: '0.75rem', border: '1px solid var(--border)' }}>
            <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: '160px', display: 'block' }}>
              <path d={areaPath} fill="rgba(37, 99, 235, 0.12)" />
              <path d={linePath} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
              {pts.map((p, i) => (
                <circle key={p.day} cx={xFor(i)} cy={yFor(p.predicted_price)} r="4" fill="var(--primary)" />
              ))}
            </svg>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Horizon</th>
                  <th>Predicted Close</th>
                  <th>Lower Bound</th>
                  <th>Upper Bound</th>
                </tr>
              </thead>
              <tbody>
                {prediction.forecast_7d.map((pt) => (
                  <tr key={pt.day}>
                    <td style={{ fontWeight: 600 }}>{pt.day}</td>
                    <td style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{pt.predicted_price}</td>
                    <td style={{ color: 'var(--bearish)' }}>₹{pt.lower_bound}</td>
                    <td style={{ color: 'var(--bullish)' }}>₹{pt.upper_bound}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        );
      })()}
    </div>
  );
}
