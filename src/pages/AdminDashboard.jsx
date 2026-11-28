import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stocks, setStocks] = useState([]);
  const [priceInputs, setPriceInputs] = useState({});
  const [message, setMessage] = useState('');

  const loadStocks = () => {
    api.getStocks().then((res) => setStocks(res.stocks || [])).catch(console.error);
  };

  useEffect(() => {
    loadStocks();
  }, []);

  const handleUpdatePrice = async (stockId) => {
    const newPrice = parseFloat(priceInputs[stockId]);
    if (!newPrice || newPrice <= 0) return;
    try {
      await api.updateStockPrice(user.id, stockId, newPrice);
      setMessage(`Updated stock #${stockId} price to ₹${newPrice}`);
      loadStocks();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '0.5rem' }}>Admin Market Control</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>Manage live stock prices and market data.</p>

      {message && (
        <div style={{ background: 'var(--bullish-bg)', color: 'var(--bullish)', padding: '0.75rem 1rem', borderRadius: '8px', marginBottom: '1rem' }}>
          {message}
        </div>
      )}

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Company</th>
              <th>Current Price</th>
              <th>New Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((s) => (
              <tr key={s.id}>
                <td style={{ fontWeight: 700 }}>{s.symbol}</td>
                <td>{s.name || s.company_name}</td>
                <td>₹{s.price}</td>
                <td style={{ maxWidth: '140px' }}>
                  <input
                    className="input"
                    type="number"
                    step="0.01"
                    placeholder={s.price}
                    value={priceInputs[s.id] || ''}
                    onChange={(e) => setPriceInputs({ ...priceInputs, [s.id]: e.target.value })}
                  />
                </td>
                <td>
                  <button className="btn btn-primary" onClick={() => handleUpdatePrice(s.id)} style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
