import React, { useState, useEffect } from 'react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from 'recharts';
import './CoordinationCenter.css';

const CoordinationCenter = () => {
  const [coordinationData, setCoordinationData] = useState({});
  const [activeOperations, setActiveOperations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateCoordinationData();
  }, []);

  const generateCoordinationData = () => {
    setLoading(true);
    
    // Generate coordination data
    const operationsData = Array.from({ length: 25 }, (_, i) => ({
      id: `OP${(i + 1).toString().padStart(4, '0')}`,
      operationName: `Operation ${['Cyber Shield', 'Digital Guardian', 'Fraud Hunter', 'Data Sentinel', 'Network Watch'][Math.floor(Math.random() * 5)]} ${i + 1}`,
      status: ['Active', 'Planning', 'Completed', 'Suspended'][Math.floor(Math.random() * 4)],
      priority: ['Critical', 'High', 'Medium', 'Low'][Math.floor(Math.random() * 4)],
      leadAgency: ['I4C', 'Delhi Police', 'Mumbai Police', 'CBI', 'NIA'][Math.floor(Math.random() * 5)],
      participatingAgencies: Math.floor(Math.random() * 5) + 2,
      startDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      expectedCompletion: new Date(Date.now() + Math.random() * 15 * 24 * 60 * 60 * 1000),
      resources: Math.floor(Math.random() * 50) + 10,
      budget: Math.floor(Math.random() * 5000000) + 500000,
      progress: Math.floor(Math.random() * 100),
      threatLevel: ['Critical', 'High', 'Medium', 'Low'][Math.floor(Math.random() * 4)]
    }));

    // Generate coordination analytics
    const analytics = {
      totalOperations: 47,
      activeOperations: operationsData.filter(op => op.status === 'Active').length,
      completedOperations: operationsData.filter(op => op.status === 'Completed').length,
      totalBudget: operationsData.reduce((sum, op) => sum + op.budget, 0),
      participatingAgencies: 12,
      crossBorderOperations: 8,
      intelligenceSharing: {
        daily: 156,
        weekly: 1089,
        monthly: 4567
      },
      operationTypes: {
        'Cyber Crime Investigation': 18,
        'Financial Fraud Prevention': 12,
        'Data Breach Response': 8,
        'Cross-Border Coordination': 6,
        'Intelligence Gathering': 3
      },
      agencyPerformance: {
        'I4C': { operations: 15, success: 12, efficiency: 0.89 },
        'Delhi Police': { operations: 8, success: 7, efficiency: 0.87 },
        'Mumbai Police': { operations: 6, success: 5, efficiency: 0.83 },
        'CBI': { operations: 5, success: 4, efficiency: 0.80 },
        'NIA': { operations: 4, success: 3, efficiency: 0.75 }
      },
      monthlyTrends: Array.from({ length: 12 }, (_, i) => ({
        month: new Date(2024, i).toLocaleDateString('en-US', { month: 'short' }),
        operations: Math.floor(20 + Math.random() * 15),
        success: Math.floor(15 + Math.random() * 10),
        budget: Math.floor(2000000 + Math.random() * 1000000)
      }))
    };

    setActiveOperations(operationsData);
    setCoordinationData(analytics);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="coordination-loading">
        <div className="coordination-spinner"></div>
        <h3>Loading Coordination Center...</h3>
        <p>Initializing cross-agency coordination systems</p>
      </div>
    );
  }

  return (
    <div className="coordination-center">
      <div className="coordination-header">
        <h1>🤝 Cross-Agency Coordination Center</h1>
        <div className="coordination-status">
          <span className="status-indicator active"></span>
          <span>Multi-Agency Operations Active</span>
        </div>
      </div>

      {/* Coordination Metrics */}
      <div className="coordination-metrics">
        <div className="metric-card critical">
          <h3>{coordinationData.totalOperations}</h3>
          <p>Total Operations</p>
          <div className="metric-subtitle">All time</div>
        </div>
        
        <div className="metric-card warning">
          <h3>{coordinationData.activeOperations}</h3>
          <p>Active Operations</p>
          <div className="metric-subtitle">Currently running</div>
        </div>
        
        <div className="metric-card info">
          <h3>{coordinationData.participatingAgencies}</h3>
          <p>Participating Agencies</p>
          <div className="metric-subtitle">Cross-agency coordination</div>
        </div>
        
        <div className="metric-card success">
          <h3>₹{(coordinationData.totalBudget / 1000000).toFixed(1)}M</h3>
          <p>Total Budget</p>
          <div className="metric-subtitle">Allocated resources</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="coordination-charts">
        <div className="chart-container">
          <h3>Monthly Operations Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={coordinationData.monthlyTrends || []}>
              <defs>
                <linearGradient id="colorOperations" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64b5f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#64b5f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#44ff44" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#44ff44" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="operations" stackId="1" stroke="#64b5f6" fill="url(#colorOperations)" name="Operations" />
              <Area type="monotone" dataKey="success" stackId="1" stroke="#44ff44" fill="url(#colorSuccess)" name="Successful" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Operation Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={Object.entries(coordinationData.operationTypes || {}).map(([type, count]) => ({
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
                {Object.entries(coordinationData.operationTypes || {}).map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Agency Performance */}
      <div className="agency-performance">
        <h2>📊 Agency Performance Analysis</h2>
        <div className="agency-grid">
          {Object.entries(coordinationData.agencyPerformance || {}).map(([agency, data]) => (
            <div key={agency} className="agency-card">
              <h3>{agency}</h3>
              <div className="agency-metrics">
                <div className="metric">
                  <span className="label">Operations:</span>
                  <span className="value">{data.operations}</span>
                </div>
                <div className="metric">
                  <span className="label">Success Rate:</span>
                  <span className="value success">{(data.efficiency * 100).toFixed(1)}%</span>
                </div>
                <div className="metric">
                  <span className="label">Efficiency:</span>
                  <div className="efficiency-bar">
                    <div 
                      className="efficiency-fill" 
                      style={{ width: `${data.efficiency * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Operations */}
      <div className="active-operations">
        <div className="section-header">
          <h2>🚀 Active Operations</h2>
          <div className="operation-actions">
            <button className="btn-primary">Launch New Operation</button>
            <button className="btn-secondary">Generate Report</button>
          </div>
        </div>

        <div className="operations-table-container">
          <table className="operations-table">
            <thead>
              <tr>
                <th>Operation ID</th>
                <th>Operation Name</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Lead Agency</th>
                <th>Progress</th>
                <th>Budget</th>
                <th>Start Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeOperations.slice(0, 15).map(operation => (
                <tr key={operation.id} className={`operation-row ${operation.priority.toLowerCase()}`}>
                  <td>{operation.id}</td>
                  <td>{operation.operationName}</td>
                  <td>
                    <span className={`status-badge ${operation.status.toLowerCase().replace(' ', '-')}`}>
                      {operation.status}
                    </span>
                  </td>
                  <td>
                    <span className={`priority-badge ${operation.priority.toLowerCase()}`}>
                      {operation.priority}
                    </span>
                  </td>
                  <td>{operation.leadAgency}</td>
                  <td>
                    <div className="progress-container">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${operation.progress}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">{operation.progress}%</span>
                    </div>
                  </td>
                  <td>₹{(operation.budget / 100000).toFixed(1)}L</td>
                  <td>{operation.startDate.toLocaleDateString()}</td>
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

export default CoordinationCenter;
