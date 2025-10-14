import React, { useState, useEffect } from 'react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from 'recharts';
import './FraudReportingSystem.css';

const FraudReportingSystem = () => {
  const [fraudData, setFraudData] = useState({});
  const [fraudReports, setFraudReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateFraudData();
  }, []);

  const generateFraudData = () => {
    setLoading(true);
    
    // Generate fraud reports data
    const reportsData = Array.from({ length: 50 }, (_, i) => ({
      id: `FR${(i + 1).toString().padStart(6, '0')}`,
      reportId: `FRAUD-${Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000}`,
      citizenName: `Citizen ${i + 1}`,
      phoneNumber: `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      email: `citizen${i + 1}@email.com`,
      fraudType: ['UPI Fraud', 'ATM Fraud', 'Credit Card Fraud', 'Online Scam', 'Investment Fraud', 'Loan Fraud'][Math.floor(Math.random() * 6)],
      amount: Math.floor(Math.random() * 500000) + 10000,
      bank: ['SBI', 'HDFC', 'ICICI', 'Axis', 'PNB', 'BOI', 'Canara', 'Union Bank'][Math.floor(Math.random() * 8)],
      accountNumber: `****${Math.floor(Math.random() * 9000) + 1000}`,
      status: ['New', 'Under Investigation', 'Resolved', 'Closed', 'Referred to Police'][Math.floor(Math.random() * 5)],
      priority: ['Critical', 'High', 'Medium', 'Low'][Math.floor(Math.random() * 4)],
      reportedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      assignedTo: ['Bank Fraud Team', 'Cyber Cell', 'Police Station', 'I4C Unit'][Math.floor(Math.random() * 4)],
      resolutionTime: Math.floor(Math.random() * 72) + 1, // hours
      recoveryAmount: Math.floor(Math.random() * 100000) + 5000,
      description: `Fraud incident involving ${['unauthorized transaction', 'phishing attack', 'social engineering', 'malware', 'fake website'][Math.floor(Math.random() * 5)]}`
    }));

    // Generate fraud analytics
    const analytics = {
      totalReports: 1247,
      newReports: reportsData.filter(r => r.status === 'New').length,
      resolvedReports: reportsData.filter(r => r.status === 'Resolved').length,
      totalAmount: reportsData.reduce((sum, r) => sum + r.amount, 0),
      recoveredAmount: reportsData.reduce((sum, r) => sum + r.recoveryAmount, 0),
      averageResolutionTime: Math.floor(reportsData.reduce((sum, r) => sum + r.resolutionTime, 0) / reportsData.length),
      fraudTypes: {
        'UPI Fraud': 456,
        'ATM Fraud': 234,
        'Credit Card Fraud': 189,
        'Online Scam': 156,
        'Investment Fraud': 123,
        'Loan Fraud': 89
      },
      bankWiseData: {
        'SBI': { reports: 234, resolved: 189, recovery: 0.78 },
        'HDFC': { reports: 189, resolved: 156, recovery: 0.82 },
        'ICICI': { reports: 156, resolved: 123, recovery: 0.75 },
        'Axis': { reports: 123, resolved: 98, recovery: 0.80 },
        'PNB': { reports: 98, resolved: 78, recovery: 0.76 },
        'BOI': { reports: 78, resolved: 62, recovery: 0.79 }
      },
      monthlyTrends: Array.from({ length: 12 }, (_, i) => ({
        month: new Date(2024, i).toLocaleDateString('en-US', { month: 'short' }),
        reports: Math.floor(80 + Math.random() * 40),
        resolved: Math.floor(60 + Math.random() * 30),
        amount: Math.floor(2000000 + Math.random() * 1000000)
      })),
      resolutionStats: {
        'Under 24 hours': 234,
        '24-48 hours': 456,
        '48-72 hours': 312,
        'Over 72 hours': 245
      }
    };

    setFraudReports(reportsData);
    setFraudData(analytics);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="fraud-loading">
        <div className="fraud-spinner"></div>
        <h3>Loading Fraud Reporting System...</h3>
        <p>Connecting to Citizen Financial Cyber Fraud Reporting Portal</p>
      </div>
    );
  }

  return (
    <div className="fraud-reporting-system">
      <div className="fraud-header">
        <h1>📝 Citizen Financial Cyber Fraud Reporting System</h1>
        <div className="fraud-status">
          <span className="status-indicator active"></span>
          <span>24/7 Fraud Reporting Active</span>
        </div>
      </div>

      {/* Fraud Metrics */}
      <div className="fraud-metrics">
        <div className="metric-card critical">
          <h3>{fraudData.totalReports?.toLocaleString()}</h3>
          <p>Total Reports</p>
          <div className="metric-subtitle">All time</div>
        </div>
        
        <div className="metric-card warning">
          <h3>{fraudData.newReports}</h3>
          <p>New Reports</p>
          <div className="metric-subtitle">Last 24 hours</div>
        </div>
        
        <div className="metric-card info">
          <h3>₹{(fraudData.totalAmount / 100000).toFixed(1)}L</h3>
          <p>Total Amount</p>
          <div className="metric-subtitle">Fraud amount reported</div>
        </div>
        
        <div className="metric-card success">
          <h3>₹{(fraudData.recoveredAmount / 100000).toFixed(1)}L</h3>
          <p>Recovered Amount</p>
          <div className="metric-subtitle">Successfully recovered</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="fraud-charts">
        <div className="chart-container">
          <h3>Monthly Fraud Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={fraudData.monthlyTrends || []}>
              <defs>
                <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ff4444" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#44ff44" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#44ff44" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Area yAxisId="left" type="monotone" dataKey="reports" stackId="1" stroke="#ff4444" fill="url(#colorReports)" name="Reports" />
              <Area yAxisId="left" type="monotone" dataKey="resolved" stackId="1" stroke="#44ff44" fill="url(#colorResolved)" name="Resolved" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Fraud Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={Object.entries(fraudData.fraudTypes || {}).map(([type, count]) => ({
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
                {Object.entries(fraudData.fraudTypes || {}).map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bank Performance */}
      <div className="bank-performance">
        <h2>🏦 Bank-wise Performance</h2>
        <div className="bank-grid">
          {Object.entries(fraudData.bankWiseData || {}).map(([bank, data]) => (
            <div key={bank} className="bank-card">
              <h3>{bank}</h3>
              <div className="bank-metrics">
                <div className="metric">
                  <span className="label">Reports:</span>
                  <span className="value">{data.reports}</span>
                </div>
                <div className="metric">
                  <span className="label">Resolved:</span>
                  <span className="value success">{data.resolved}</span>
                </div>
                <div className="metric">
                  <span className="label">Recovery Rate:</span>
                  <span className="value">{(data.recovery * 100).toFixed(1)}%</span>
                </div>
                <div className="metric">
                  <span className="label">Performance:</span>
                  <div className="performance-bar">
                    <div 
                      className="performance-fill" 
                      style={{ width: `${data.recovery * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resolution Statistics */}
      <div className="resolution-stats">
        <h2>⏱️ Resolution Time Statistics</h2>
        <div className="resolution-grid">
          {Object.entries(fraudData.resolutionStats || {}).map(([timeframe, count]) => (
            <div key={timeframe} className="resolution-card">
              <h3>{timeframe}</h3>
              <div className="resolution-count">{count}</div>
              <div className="resolution-percentage">
                {((count / fraudData.totalReports) * 100).toFixed(1)}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fraud Reports */}
      <div className="fraud-reports">
        <div className="section-header">
          <h2>📋 Recent Fraud Reports</h2>
          <div className="report-actions">
            <button className="btn-primary">New Report</button>
            <button className="btn-secondary">Export Data</button>
          </div>
        </div>

        <div className="reports-table-container">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Citizen</th>
                <th>Fraud Type</th>
                <th>Amount</th>
                <th>Bank</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Reported Date</th>
                <th>Resolution Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {fraudReports.slice(0, 20).map(report => (
                <tr key={report.id} className={`report-row ${report.priority.toLowerCase()}`}>
                  <td>{report.reportId}</td>
                  <td>{report.citizenName}</td>
                  <td>{report.fraudType}</td>
                  <td>₹{(report.amount / 100000).toFixed(1)}L</td>
                  <td>{report.bank}</td>
                  <td>
                    <span className={`status-badge ${report.status.toLowerCase().replace(' ', '-')}`}>
                      {report.status}
                    </span>
                  </td>
                  <td>
                    <span className={`priority-badge ${report.priority.toLowerCase()}`}>
                      {report.priority}
                    </span>
                  </td>
                  <td>{report.reportedDate.toLocaleDateString()}</td>
                  <td>{report.resolutionTime}h</td>
                  <td>
                    <button className="btn-small primary">View</button>
                    <button className="btn-small secondary">Update</button>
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

export default FraudReportingSystem;
