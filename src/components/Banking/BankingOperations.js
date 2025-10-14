import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, AreaChart, Area, CartesianGrid, Legend
} from 'recharts';
import './BankingOperations.css';

const BankingOperations = () => {
  const [bankingData, setBankingData] = useState({});
  const [suspiciousAccounts, setSuspiciousAccounts] = useState([]);
  const [, setBlockedAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateBankingData();
  }, []);

  const generateBankingData = () => {
    setLoading(true);
    
    // Generate suspicious accounts data
    const suspiciousAccountsData = Array.from({ length: 25 }, (_, i) => ({
      id: `ACC${(i + 1).toString().padStart(4, '0')}`,
      accountNumber: `****${Math.floor(Math.random() * 9000) + 1000}`,
      accountHolder: `Account Holder ${i + 1}`,
      bank: ['SBI', 'HDFC', 'ICICI', 'Axis', 'PNB'][Math.floor(Math.random() * 5)],
      riskScore: 0.6 + Math.random() * 0.4,
      suspiciousTransactions: Math.floor(Math.random() * 20) + 5,
      totalAmount: Math.floor(Math.random() * 500000) + 100000,
      lastActivity: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      status: Math.random() > 0.7 ? 'blocked' : 'monitoring',
      muleAccount: Math.random() > 0.6,
      flaggedReasons: [
        'Unusual withdrawal patterns',
        'Multiple small transactions',
        'High-frequency transfers',
        'Suspicious timing patterns'
      ].slice(0, Math.floor(Math.random() * 3) + 1)
    }));

    // Generate banking analytics
    const analytics = {
      totalAccounts: 125000,
      suspiciousAccounts: suspiciousAccountsData.length,
      blockedAccounts: suspiciousAccountsData.filter(acc => acc.status === 'blocked').length,
      totalSuspiciousAmount: suspiciousAccountsData.reduce((sum, acc) => sum + acc.totalAmount, 0),
      dailyTransactions: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        normal: Math.floor(8000 + Math.random() * 2000),
        suspicious: Math.floor(50 + Math.random() * 100),
        blocked: Math.floor(10 + Math.random() * 30)
      })),
      bankWiseAnalysis: {
        'SBI': { total: 45000, suspicious: 8, blocked: 3, risk: 0.65 },
        'HDFC': { total: 32000, suspicious: 5, blocked: 2, risk: 0.58 },
        'ICICI': { total: 28000, suspicious: 7, blocked: 4, risk: 0.72 },
        'Axis': { total: 20000, suspicious: 3, blocked: 1, risk: 0.45 }
      },
      riskTrends: Array.from({ length: 24 }, (_, h) => ({
        hour: h,
        riskLevel: 0.3 + 0.4 * Math.sin((h - 6) * Math.PI / 12) + Math.random() * 0.1,
        suspiciousActivity: Math.floor(5 + 15 * Math.sin((h - 6) * Math.PI / 12) + Math.random() * 5)
      }))
    };

    setSuspiciousAccounts(suspiciousAccountsData);
    setBlockedAccounts(suspiciousAccountsData.filter(acc => acc.status === 'blocked'));
    setBankingData(analytics);
    setLoading(false);
  };

  const handleBlockAccount = (accountId) => {
    setSuspiciousAccounts(prev => 
      prev.map(acc => 
        acc.id === accountId 
          ? { ...acc, status: 'blocked' }
          : acc
      )
    );
    setBlockedAccounts(prev => [
      ...prev,
      suspiciousAccounts.find(acc => acc.id === accountId)
    ]);
  };

  const handleUnblockAccount = (accountId) => {
    setSuspiciousAccounts(prev => 
      prev.map(acc => 
        acc.id === accountId 
          ? { ...acc, status: 'monitoring' }
          : acc
      )
    );
    setBlockedAccounts(prev => prev.filter(acc => acc.id !== accountId));
  };

  if (loading) {
    return (
      <div className="banking-loading">
        <div className="banking-spinner"></div>
        <h3>Loading Banking Operations...</h3>
        <p>Analyzing account data and risk patterns</p>
      </div>
    );
  }

  return (
    <div className="banking-operations">
      <div className="banking-header">
        <h1>🏦 Banking Operations Center</h1>
        <div className="banking-status">
          <span className="status-indicator active"></span>
          <span>Real-time Monitoring Active</span>
        </div>
      </div>

      {/* Banking Metrics */}
      <div className="banking-metrics">
        <div className="metric-card">
          <h3>{bankingData.totalAccounts?.toLocaleString()}</h3>
          <p>Total Accounts</p>
          <div className="metric-subtitle">Active monitoring</div>
        </div>
        
        <div className="metric-card warning">
          <h3>{bankingData.suspiciousAccounts}</h3>
          <p>Suspicious Accounts</p>
          <div className="metric-subtitle">Under investigation</div>
        </div>
        
        <div className="metric-card critical">
          <h3>{bankingData.blockedAccounts}</h3>
          <p>Blocked Accounts</p>
          <div className="metric-subtitle">Prevented fraud</div>
        </div>
        
        <div className="metric-card info">
          <h3>₹{(bankingData.totalSuspiciousAmount / 100000).toFixed(1)}L</h3>
          <p>Suspicious Amount</p>
          <div className="metric-subtitle">At risk</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="banking-charts">
        <div className="chart-container">
          <h3>Daily Transaction Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={bankingData.dailyTransactions || []}>
              <defs>
                <linearGradient id="colorNormal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#44ff44" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#44ff44" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSuspicious" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffaa00" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ffaa00" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ff4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="normal" stackId="1" stroke="#44ff44" fill="url(#colorNormal)" name="Normal" />
              <Area type="monotone" dataKey="suspicious" stackId="1" stroke="#ffaa00" fill="url(#colorSuspicious)" name="Suspicious" />
              <Area type="monotone" dataKey="blocked" stackId="1" stroke="#ff4444" fill="url(#colorBlocked)" name="Blocked" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Bank-wise Risk Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={Object.entries(bankingData.bankWiseAnalysis || {}).map(([bank, data]) => ({
              bank,
              suspicious: data.suspicious,
              blocked: data.blocked,
              risk: data.risk * 100
            }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="bank" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="suspicious" fill="#ffaa00" name="Suspicious" />
              <Bar dataKey="blocked" fill="#ff4444" name="Blocked" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Trends */}
      <div className="risk-trends-section">
        <h2>📈 24-Hour Risk Trends</h2>
        <div className="trends-chart">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={bankingData.riskTrends || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="riskLevel" stroke="#ff4444" strokeWidth={2} name="Risk Level" />
              <Line yAxisId="right" type="monotone" dataKey="suspiciousActivity" stroke="#ffaa00" strokeWidth={2} name="Suspicious Activity" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Suspicious Accounts Table */}
      <div className="accounts-section">
        <div className="section-header">
          <h2>🚨 Suspicious Accounts</h2>
          <div className="account-actions">
            <button className="btn-primary">Block All High Risk</button>
            <button className="btn-secondary">Generate Report</button>
          </div>
        </div>

        <div className="accounts-table-container">
          <table className="accounts-table">
            <thead>
              <tr>
                <th>Account ID</th>
                <th>Account Number</th>
                <th>Bank</th>
                <th>Risk Score</th>
                <th>Suspicious Txns</th>
                <th>Amount</th>
                <th>Last Activity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {suspiciousAccounts.map(account => (
                <tr key={account.id} className={`account-row ${account.status}`}>
                  <td>{account.id}</td>
                  <td>{account.accountNumber}</td>
                  <td>{account.bank}</td>
                  <td>
                    <span className={`risk-score ${account.riskScore > 0.8 ? 'critical' : account.riskScore > 0.6 ? 'high' : 'medium'}`}>
                      {(account.riskScore * 100).toFixed(1)}%
                    </span>
                  </td>
                  <td>{account.suspiciousTransactions}</td>
                  <td>₹{(account.totalAmount / 100000).toFixed(1)}L</td>
                  <td>{account.lastActivity.toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${account.status}`}>
                      {account.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {account.status === 'monitoring' ? (
                      <button 
                        className="btn-small danger"
                        onClick={() => handleBlockAccount(account.id)}
                      >
                        Block
                      </button>
                    ) : (
                      <button 
                        className="btn-small success"
                        onClick={() => handleUnblockAccount(account.id)}
                      >
                        Unblock
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Account Details Modal would go here */}
    </div>
  );
};

export default BankingOperations;
