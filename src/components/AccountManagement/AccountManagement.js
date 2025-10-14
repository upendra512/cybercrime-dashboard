import React, { useState, useEffect } from 'react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from 'recharts';
import './AccountManagement.css';

const AccountManagement = () => {
  const [accountData, setAccountData] = useState({});
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateAccountData();
  }, []);

  const generateAccountData = () => {
    setLoading(true);
    
    // Generate account data
    const accountsList = Array.from({ length: 100 }, (_, i) => ({
      id: `ACC${(i + 1).toString().padStart(6, '0')}`,
      accountNumber: `****${Math.floor(Math.random() * 9000) + 1000}`,
      accountHolder: `Account Holder ${i + 1}`,
      bank: ['SBI', 'HDFC', 'ICICI', 'Axis', 'PNB', 'BOI', 'Canara', 'Union Bank'][Math.floor(Math.random() * 8)],
      accountType: ['Savings', 'Current', 'Fixed Deposit', 'Recurring Deposit', 'NRI'][Math.floor(Math.random() * 5)],
      balance: Math.floor(Math.random() * 1000000) + 10000,
      riskScore: Math.random(),
      status: ['Active', 'Suspended', 'Blocked', 'Under Review', 'Closed'][Math.floor(Math.random() * 5)],
      lastTransaction: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      transactionCount: Math.floor(Math.random() * 100) + 1,
      suspiciousActivity: Math.random() > 0.7,
      kycStatus: ['Complete', 'Pending', 'Expired', 'Under Review'][Math.floor(Math.random() * 4)],
      createdDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
      branch: ['Main Branch', 'City Branch', 'Sub Branch', 'Digital Branch'][Math.floor(Math.random() * 4)],
      mobileNumber: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      email: `account${i + 1}@email.com`
    }));

    // Generate account analytics
    const analytics = {
      totalAccounts: 125000,
      activeAccounts: accountsList.filter(a => a.status === 'Active').length,
      suspendedAccounts: accountsList.filter(a => a.status === 'Suspended').length,
      blockedAccounts: accountsList.filter(a => a.status === 'Blocked').length,
      highRiskAccounts: accountsList.filter(a => a.riskScore > 0.7).length,
      totalBalance: accountsList.reduce((sum, a) => sum + a.balance, 0),
      averageBalance: Math.floor(accountsList.reduce((sum, a) => sum + a.balance, 0) / accountsList.length),
      suspiciousAccounts: accountsList.filter(a => a.suspiciousActivity).length,
      accountTypes: {
        'Savings': 45678,
        'Current': 23456,
        'Fixed Deposit': 12345,
        'Recurring Deposit': 8765,
        'NRI': 3456
      },
      bankDistribution: {
        'SBI': { accounts: 23456, balance: 1250000000, risk: 0.65 },
        'HDFC': { accounts: 18923, balance: 980000000, risk: 0.58 },
        'ICICI': { accounts: 15678, balance: 850000000, risk: 0.72 },
        'Axis': { accounts: 12345, balance: 650000000, risk: 0.45 },
        'PNB': { accounts: 9876, balance: 420000000, risk: 0.68 },
        'BOI': { accounts: 7654, balance: 320000000, risk: 0.55 },
        'Canara': { accounts: 5432, balance: 250000000, risk: 0.62 },
        'Union Bank': { accounts: 4321, balance: 180000000, risk: 0.48 }
      },
      monthlyTrends: Array.from({ length: 12 }, (_, i) => ({
        month: new Date(2024, i).toLocaleDateString('en-US', { month: 'short' }),
        newAccounts: Math.floor(800 + Math.random() * 200),
        closedAccounts: Math.floor(50 + Math.random() * 50),
        transactions: Math.floor(50000 + Math.random() * 20000)
      })),
      riskDistribution: {
        'Low Risk (0-0.3)': 45678,
        'Medium Risk (0.3-0.7)': 34567,
        'High Risk (0.7-1.0)': 12345
      }
    };

    setAccounts(accountsList);
    setAccountData(analytics);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="account-loading">
        <div className="account-spinner"></div>
        <h3>Loading Account Management...</h3>
        <p>Accessing banking account database</p>
      </div>
    );
  }

  return (
    <div className="account-management">
      <div className="account-header">
        <h1>👥 Account Management Center</h1>
        <div className="account-status">
          <span className="status-indicator active"></span>
          <span>Banking Account Database Connected</span>
        </div>
      </div>

      {/* Account Metrics */}
      <div className="account-metrics">
        <div className="metric-card critical">
          <h3>{accountData.totalAccounts?.toLocaleString()}</h3>
          <p>Total Accounts</p>
          <div className="metric-subtitle">All banks</div>
        </div>
        
        <div className="metric-card warning">
          <h3>{accountData.highRiskAccounts}</h3>
          <p>High Risk Accounts</p>
          <div className="metric-subtitle">Require monitoring</div>
        </div>
        
        <div className="metric-card info">
          <h3>₹{(accountData.totalBalance / 1000000000).toFixed(1)}B</h3>
          <p>Total Balance</p>
          <div className="metric-subtitle">All accounts</div>
        </div>
        
        <div className="metric-card success">
          <h3>{accountData.suspiciousAccounts}</h3>
          <p>Suspicious Activity</p>
          <div className="metric-subtitle">Under investigation</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="account-charts">
        <div className="chart-container">
          <h3>Account Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={Object.entries(accountData.accountTypes || {}).map(([type, count]) => ({
                  name: type,
                  value: count,
                  color: `hsl(${Math.random() * 360}, 70%, 50%)`
                }))}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {Object.entries(accountData.accountTypes || {}).map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Monthly Account Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={accountData.monthlyTrends || []}>
              <defs>
                <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#44ff44" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#44ff44" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorClosed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ff4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Area yAxisId="left" type="monotone" dataKey="newAccounts" stackId="1" stroke="#44ff44" fill="url(#colorNew)" name="New Accounts" />
              <Area yAxisId="left" type="monotone" dataKey="closedAccounts" stackId="1" stroke="#ff4444" fill="url(#colorClosed)" name="Closed Accounts" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bank Performance */}
      <div className="bank-performance">
        <h2>🏦 Bank-wise Account Analysis</h2>
        <div className="bank-grid">
          {Object.entries(accountData.bankDistribution || {}).map(([bank, data]) => (
            <div key={bank} className="bank-card">
              <h3>{bank}</h3>
              <div className="bank-metrics">
                <div className="metric">
                  <span className="label">Accounts:</span>
                  <span className="value">{data.accounts.toLocaleString()}</span>
                </div>
                <div className="metric">
                  <span className="label">Balance:</span>
                  <span className="value">₹{(data.balance / 1000000000).toFixed(1)}B</span>
                </div>
                <div className="metric">
                  <span className="label">Risk Level:</span>
                  <span className={`risk-level ${data.risk > 0.7 ? 'high' : data.risk > 0.4 ? 'medium' : 'low'}`}>
                    {data.risk > 0.7 ? 'High' : data.risk > 0.4 ? 'Medium' : 'Low'}
                  </span>
                </div>
                <div className="metric">
                  <span className="label">Risk Score:</span>
                  <div className="risk-bar">
                    <div 
                      className="risk-fill" 
                      style={{ width: `${data.risk * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="risk-distribution">
        <h2>⚠️ Risk Distribution Analysis</h2>
        <div className="risk-grid">
          {Object.entries(accountData.riskDistribution || {}).map(([risk, count]) => (
            <div key={risk} className="risk-card">
              <h3>{risk}</h3>
              <div className="risk-count">{count.toLocaleString()}</div>
              <div className="risk-percentage">
                {((count / accountData.totalAccounts) * 100).toFixed(1)}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Account List */}
      <div className="account-list">
        <div className="section-header">
          <h2>📋 Account Management</h2>
          <div className="account-actions">
            <button className="btn-primary">Block High Risk</button>
            <button className="btn-secondary">Export Data</button>
          </div>
        </div>

        <div className="accounts-table-container">
          <table className="accounts-table">
            <thead>
              <tr>
                <th>Account ID</th>
                <th>Account Number</th>
                <th>Holder Name</th>
                <th>Bank</th>
                <th>Type</th>
                <th>Balance</th>
                <th>Risk Score</th>
                <th>Status</th>
                <th>KYC Status</th>
                <th>Last Transaction</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {accounts.slice(0, 25).map(account => (
                <tr key={account.id} className={`account-row ${account.riskScore > 0.7 ? 'high-risk' : account.riskScore > 0.4 ? 'medium-risk' : 'low-risk'}`}>
                  <td>{account.id}</td>
                  <td>{account.accountNumber}</td>
                  <td>{account.accountHolder}</td>
                  <td>{account.bank}</td>
                  <td>{account.accountType}</td>
                  <td>₹{(account.balance / 100000).toFixed(1)}L</td>
                  <td>
                    <span className={`risk-score ${account.riskScore > 0.7 ? 'high' : account.riskScore > 0.4 ? 'medium' : 'low'}`}>
                      {(account.riskScore * 100).toFixed(1)}%
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${account.status.toLowerCase().replace(' ', '-')}`}>
                      {account.status}
                    </span>
                  </td>
                  <td>
                    <span className={`kyc-badge ${account.kycStatus.toLowerCase().replace(' ', '-')}`}>
                      {account.kycStatus}
                    </span>
                  </td>
                  <td>{account.lastTransaction.toLocaleDateString()}</td>
                  <td>
                    <button className="btn-small primary">View</button>
                    <button className="btn-small secondary">Block</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AccountManagement;
