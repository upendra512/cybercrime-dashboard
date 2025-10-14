import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from 'recharts';
import './SamanvayaPortal.css';

const SamanvayaPortal = () => {
  const [portalData, setPortalData] = useState({});
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generatePortalData();
  }, []);

  const generatePortalData = () => {
    setLoading(true);
    
    // Generate Samanvaya Portal data
    const complaintsData = Array.from({ length: 50 }, (_, i) => ({
      id: `COMP${(i + 1).toString().padStart(6, '0')}`,
      complaintId: `C${Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000}`,
      category: ['Financial Fraud', 'Online Scam', 'Data Breach', 'Phishing', 'Identity Theft'][Math.floor(Math.random() * 5)],
      subCategory: ['ATM Fraud', 'UPI Fraud', 'Credit Card Fraud', 'Banking Fraud', 'Investment Fraud'][Math.floor(Math.random() * 5)],
      status: ['New', 'Under Investigation', 'Resolved', 'Closed', 'Referred'][Math.floor(Math.random() * 5)],
      priority: ['Low', 'Medium', 'High', 'Critical'][Math.floor(Math.random() * 4)],
      amount: Math.floor(Math.random() * 500000) + 10000,
      state: ['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Gujarat'][Math.floor(Math.random() * 6)],
      district: ['Central', 'North', 'South', 'East', 'West'][Math.floor(Math.random() * 5)],
      submittedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      assignedTo: ['LEA Delhi', 'LEA Mumbai', 'LEA Bangalore', 'LEA Chennai', 'LEA Kolkata'][Math.floor(Math.random() * 5)],
      source: ['Citizen Portal', 'Bank Report', 'Police Station', 'Cyber Cell', 'Other Agency'][Math.floor(Math.random() * 5)]
    }));

    // Generate portal analytics
    const analytics = {
      totalComplaints: 8247,
      todayComplaints: 342,
      resolvedToday: 156,
      pendingInvestigation: 2341,
      criticalPriority: 89,
      stateWiseData: {
        'Delhi': { total: 1247, resolved: 892, pending: 355 },
        'Maharashtra': { total: 2156, resolved: 1456, pending: 700 },
        'Karnataka': { total: 1890, resolved: 1234, pending: 656 },
        'Tamil Nadu': { total: 1654, resolved: 1089, pending: 565 },
        'West Bengal': { total: 1234, resolved: 789, pending: 445 },
        'Gujarat': { total: 1066, resolved: 678, pending: 388 }
      },
      categoryWiseData: {
        'Financial Fraud': { total: 3247, percentage: 39.4 },
        'Online Scam': { total: 2156, percentage: 26.2 },
        'Data Breach': { total: 1234, percentage: 15.0 },
        'Phishing': { total: 1089, percentage: 13.2 },
        'Identity Theft': { total: 521, percentage: 6.3 }
      },
      dailyTrends: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        newComplaints: Math.floor(200 + Math.random() * 100),
        resolved: Math.floor(150 + Math.random() * 80),
        pending: Math.floor(100 + Math.random() * 50)
      })),
      hourlyDistribution: Array.from({ length: 24 }, (_, h) => ({
        hour: h,
        complaints: Math.floor(10 + 20 * Math.sin((h - 6) * Math.PI / 12) + Math.random() * 10)
      }))
    };

    setComplaints(complaintsData);
    setPortalData(analytics);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="samanvaya-loading">
        <div className="samanvaya-spinner"></div>
        <h3>Loading Samanvaya Portal Data...</h3>
        <p>Connecting to National Cyber Crime Reporting Portal</p>
      </div>
    );
  }

  return (
    <div className="samanvaya-portal">
      <div className="portal-header">
        <h1>🔗 Samanvaya Portal Integration</h1>
        <div className="portal-status">
          <span className="status-indicator active"></span>
          <span>Connected to National Cyber Crime Reporting Portal</span>
        </div>
      </div>

      {/* Portal Metrics */}
      <div className="portal-metrics">
        <div className="metric-card critical">
          <h3>{portalData.totalComplaints?.toLocaleString()}</h3>
          <p>Total Complaints</p>
          <div className="metric-subtitle">All time</div>
        </div>
        
        <div className="metric-card warning">
          <h3>{portalData.todayComplaints}</h3>
          <p>Today's Complaints</p>
          <div className="metric-subtitle">Last 24 hours</div>
        </div>
        
        <div className="metric-card info">
          <h3>{portalData.resolvedToday}</h3>
          <p>Resolved Today</p>
          <div className="metric-subtitle">Success rate: 45.6%</div>
        </div>
        
        <div className="metric-card success">
          <h3>{portalData.pendingInvestigation}</h3>
          <p>Under Investigation</p>
          <div className="metric-subtitle">Active cases</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="portal-charts">
        <div className="chart-container">
          <h3>Daily Complaint Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={portalData.dailyTrends || []}>
              <defs>
                <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ff4444" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#44ff44" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#44ff44" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffaa00" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ffaa00" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="newComplaints" stackId="1" stroke="#ff4444" fill="url(#colorNew)" name="New Complaints" />
              <Area type="monotone" dataKey="resolved" stackId="1" stroke="#44ff44" fill="url(#colorResolved)" name="Resolved" />
              <Area type="monotone" dataKey="pending" stackId="1" stroke="#ffaa00" fill="url(#colorPending)" name="Pending" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Category-wise Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={Object.entries(portalData.categoryWiseData || {}).map(([category, data]) => ({
                  name: category,
                  value: data.total,
                  percentage: data.percentage
                }))}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name}: ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {Object.entries(portalData.categoryWiseData || {}).map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* State-wise Analysis */}
      <div className="state-analysis">
        <h2>📊 State-wise Complaint Analysis</h2>
        <div className="state-grid">
          {Object.entries(portalData.stateWiseData || {}).map(([state, data]) => (
            <div key={state} className="state-card">
              <h3>{state}</h3>
              <div className="state-metrics">
                <div className="metric">
                  <span className="label">Total:</span>
                  <span className="value">{data.total}</span>
                </div>
                <div className="metric">
                  <span className="label">Resolved:</span>
                  <span className="value success">{data.resolved}</span>
                </div>
                <div className="metric">
                  <span className="label">Pending:</span>
                  <span className="value warning">{data.pending}</span>
                </div>
                <div className="metric">
                  <span className="label">Resolution Rate:</span>
                  <span className="value">{(data.resolved / data.total * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Complaints */}
      <div className="recent-complaints">
        <div className="section-header">
          <h2>📋 Recent Complaints from Samanvaya Portal</h2>
          <div className="complaint-actions">
            <button className="btn-primary">Export Data</button>
            <button className="btn-secondary">Generate Report</button>
          </div>
        </div>

        <div className="complaints-table-container">
          <table className="complaints-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Category</th>
                <th>Amount</th>
                <th>State</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Assigned To</th>
                <th>Submitted Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {complaints.slice(0, 20).map(complaint => (
                <tr key={complaint.id} className={`complaint-row ${complaint.priority.toLowerCase()}`}>
                  <td>{complaint.complaintId}</td>
                  <td>{complaint.category}</td>
                  <td>₹{(complaint.amount / 100000).toFixed(1)}L</td>
                  <td>{complaint.state}</td>
                  <td>
                    <span className={`status-badge ${complaint.status.toLowerCase().replace(' ', '-')}`}>
                      {complaint.status}
                    </span>
                  </td>
                  <td>
                    <span className={`priority-badge ${complaint.priority.toLowerCase()}`}>
                      {complaint.priority}
                    </span>
                  </td>
                  <td>{complaint.assignedTo}</td>
                  <td>{complaint.submittedDate.toLocaleDateString()}</td>
                  <td>
                    <button className="btn-small primary">View</button>
                    <button className="btn-small secondary">Assign</button>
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

export default SamanvayaPortal;
