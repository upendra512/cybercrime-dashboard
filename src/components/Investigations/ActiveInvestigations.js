import React, { useState, useEffect } from 'react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from 'recharts';
import './ActiveInvestigations.css';

const ActiveInvestigations = () => {
  const [investigationData, setInvestigationData] = useState({});
  const [investigations, setInvestigations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateInvestigationData();
  }, []);

  const generateInvestigationData = () => {
    setLoading(true);
    
    // Generate investigations data
    const investigationsList = Array.from({ length: 40 }, (_, i) => ({
      id: `INV${(i + 1).toString().padStart(6, '0')}`,
      caseNumber: `CASE-${Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000}`,
      title: `Investigation ${i + 1}: ${['Cyber Fraud', 'Data Breach', 'Online Scam', 'Financial Crime', 'Identity Theft', 'Phishing Attack'][Math.floor(Math.random() * 6)]}`,
      type: ['Financial Fraud', 'Cyber Crime', 'Data Breach', 'Online Scam', 'Identity Theft', 'Phishing'][Math.floor(Math.random() * 6)],
      status: ['Active', 'Under Review', 'Evidence Collection', 'Court Proceedings', 'Closed', 'Suspended'][Math.floor(Math.random() * 6)],
      priority: ['Critical', 'High', 'Medium', 'Low'][Math.floor(Math.random() * 4)],
      assignedOfficer: `Officer ${Math.floor(Math.random() * 20) + 1}`,
      assignedTeam: ['Cyber Crime Unit', 'Financial Crimes Division', 'Digital Forensics Team', 'Special Investigation Unit'][Math.floor(Math.random() * 4)],
      jurisdiction: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'][Math.floor(Math.random() * 6)],
      reportedDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
      lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      evidenceCount: Math.floor(Math.random() * 50) + 5,
      witnessCount: Math.floor(Math.random() * 10) + 1,
      suspectCount: Math.floor(Math.random() * 5) + 1,
      estimatedValue: Math.floor(Math.random() * 10000000) + 100000,
      progress: Math.floor(Math.random() * 100),
      description: `Investigation involving ${['unauthorized access', 'financial fraud', 'data theft', 'online scam', 'identity theft'][Math.floor(Math.random() * 5)]} with multiple suspects and evidence`
    }));

    // Generate investigation analytics
    const analytics = {
      totalInvestigations: 234,
      activeInvestigations: investigationsList.filter(i => i.status === 'Active').length,
      closedInvestigations: investigationsList.filter(i => i.status === 'Closed').length,
      criticalInvestigations: investigationsList.filter(i => i.priority === 'Critical').length,
      totalEvidence: investigationsList.reduce((sum, i) => sum + i.evidenceCount, 0),
      totalWitnesses: investigationsList.reduce((sum, i) => sum + i.witnessCount, 0),
      totalSuspects: investigationsList.reduce((sum, i) => sum + i.suspectCount, 0),
      totalValue: investigationsList.reduce((sum, i) => sum + i.estimatedValue, 0),
      investigationTypes: {
        'Financial Fraud': 89,
        'Cyber Crime': 67,
        'Data Breach': 45,
        'Online Scam': 23,
        'Identity Theft': 7,
        'Phishing': 3
      },
      statusDistribution: {
        'Active': 89,
        'Under Review': 45,
        'Evidence Collection': 34,
        'Court Proceedings': 23,
        'Closed': 32,
        'Suspended': 11
      },
      teamPerformance: {
        'Cyber Crime Unit': { cases: 89, solved: 67, efficiency: 0.75 },
        'Financial Crimes Division': { cases: 67, solved: 45, efficiency: 0.67 },
        'Digital Forensics Team': { cases: 45, solved: 34, efficiency: 0.76 },
        'Special Investigation Unit': { cases: 33, solved: 23, efficiency: 0.70 }
      },
      monthlyTrends: Array.from({ length: 12 }, (_, i) => ({
        month: new Date(2024, i).toLocaleDateString('en-US', { month: 'short' }),
        newCases: Math.floor(15 + Math.random() * 10),
        closedCases: Math.floor(10 + Math.random() * 8),
        evidenceCollected: Math.floor(200 + Math.random() * 100)
      })),
      jurisdictionStats: {
        'Delhi': { cases: 45, solved: 34, active: 11 },
        'Mumbai': { cases: 38, solved: 28, active: 10 },
        'Bangalore': { cases: 32, solved: 24, active: 8 },
        'Chennai': { cases: 28, solved: 21, active: 7 },
        'Kolkata': { cases: 25, solved: 18, active: 7 },
        'Hyderabad': { cases: 22, solved: 16, active: 6 }
      }
    };

    setInvestigations(investigationsList);
    setInvestigationData(analytics);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="investigation-loading">
        <div className="investigation-spinner"></div>
        <h3>Loading Active Investigations...</h3>
        <p>Accessing law enforcement database</p>
      </div>
    );
  }

  return (
    <div className="active-investigations">
      <div className="investigation-header">
        <h1>🔍 Active Investigations Center</h1>
        <div className="investigation-status">
          <span className="status-indicator active"></span>
          <span>Law Enforcement Database Connected</span>
        </div>
      </div>

      {/* Investigation Metrics */}
      <div className="investigation-metrics">
        <div className="metric-card critical">
          <h3>{investigationData.totalInvestigations}</h3>
          <p>Total Cases</p>
          <div className="metric-subtitle">All time</div>
        </div>
        
        <div className="metric-card warning">
          <h3>{investigationData.activeInvestigations}</h3>
          <p>Active Cases</p>
          <div className="metric-subtitle">Currently under investigation</div>
        </div>
        
        <div className="metric-card info">
          <h3>{investigationData.totalEvidence}</h3>
          <p>Evidence Items</p>
          <div className="metric-subtitle">Collected evidence</div>
        </div>
        
        <div className="metric-card success">
          <h3>₹{(investigationData.totalValue / 10000000).toFixed(1)}Cr</h3>
          <p>Case Value</p>
          <div className="metric-subtitle">Total estimated value</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="investigation-charts">
        <div className="chart-container">
          <h3>Monthly Case Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={investigationData.monthlyTrends || []}>
              <defs>
                <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff4444" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ff4444" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorClosed" x1="0" y1="0" x2="0" y2="1">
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
              <Area yAxisId="left" type="monotone" dataKey="newCases" stackId="1" stroke="#ff4444" fill="url(#colorNew)" name="New Cases" />
              <Area yAxisId="left" type="monotone" dataKey="closedCases" stackId="1" stroke="#44ff44" fill="url(#colorClosed)" name="Closed Cases" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Investigation Types</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={Object.entries(investigationData.investigationTypes || {}).map(([type, count]) => ({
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
                {Object.entries(investigationData.investigationTypes || {}).map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Team Performance */}
      <div className="team-performance">
        <h2>👥 Team Performance Analysis</h2>
        <div className="team-grid">
          {Object.entries(investigationData.teamPerformance || {}).map(([team, data]) => (
            <div key={team} className="team-card">
              <h3>{team}</h3>
              <div className="team-metrics">
                <div className="metric">
                  <span className="label">Cases:</span>
                  <span className="value">{data.cases}</span>
                </div>
                <div className="metric">
                  <span className="label">Solved:</span>
                  <span className="value success">{data.solved}</span>
                </div>
                <div className="metric">
                  <span className="label">Efficiency:</span>
                  <span className="value">{(data.efficiency * 100).toFixed(1)}%</span>
                </div>
                <div className="metric">
                  <span className="label">Performance:</span>
                  <div className="performance-bar">
                    <div 
                      className="performance-fill" 
                      style={{ width: `${data.efficiency * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Jurisdiction Analysis */}
      <div className="jurisdiction-analysis">
        <h2>🗺️ Jurisdiction-wise Analysis</h2>
        <div className="jurisdiction-grid">
          {Object.entries(investigationData.jurisdictionStats || {}).map(([jurisdiction, data]) => (
            <div key={jurisdiction} className="jurisdiction-card">
              <h3>{jurisdiction}</h3>
              <div className="jurisdiction-metrics">
                <div className="metric">
                  <span className="label">Total Cases:</span>
                  <span className="value">{data.cases}</span>
                </div>
                <div className="metric">
                  <span className="label">Solved:</span>
                  <span className="value success">{data.solved}</span>
                </div>
                <div className="metric">
                  <span className="label">Active:</span>
                  <span className="value warning">{data.active}</span>
                </div>
                <div className="metric">
                  <span className="label">Success Rate:</span>
                  <span className="value">{(data.solved / data.cases * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Investigations List */}
      <div className="investigations-list">
        <div className="section-header">
          <h2>📋 Active Investigations</h2>
          <div className="investigation-actions">
            <button className="btn-primary">New Investigation</button>
            <button className="btn-secondary">Generate Report</button>
          </div>
        </div>

        <div className="investigations-table-container">
          <table className="investigations-table">
            <thead>
              <tr>
                <th>Case Number</th>
                <th>Title</th>
                <th>Type</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Assigned Officer</th>
                <th>Jurisdiction</th>
                <th>Progress</th>
                <th>Evidence</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {investigations.slice(0, 20).map(investigation => (
                <tr key={investigation.id} className={`investigation-row ${investigation.priority.toLowerCase()}`}>
                  <td>{investigation.caseNumber}</td>
                  <td className="investigation-title">{investigation.title}</td>
                  <td>{investigation.type}</td>
                  <td>
                    <span className={`status-badge ${investigation.status.toLowerCase().replace(' ', '-')}`}>
                      {investigation.status}
                    </span>
                  </td>
                  <td>
                    <span className={`priority-badge ${investigation.priority.toLowerCase()}`}>
                      {investigation.priority}
                    </span>
                  </td>
                  <td>{investigation.assignedOfficer}</td>
                  <td>{investigation.jurisdiction}</td>
                  <td>
                    <div className="progress-container">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${investigation.progress}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">{investigation.progress}%</span>
                    </div>
                  </td>
                  <td>{investigation.evidenceCount}</td>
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

export default ActiveInvestigations;
