import React, { useState, useEffect } from 'react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from 'recharts';
import './TeamDeployments.css';

const TeamDeployments = () => {
  const [deploymentData, setDeploymentData] = useState({});
  const [deployments, setDeployments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateDeploymentData();
  }, []);

  const generateDeploymentData = () => {
    setLoading(true);
    
    // Generate deployments data
    const deploymentsList = Array.from({ length: 30 }, (_, i) => ({
      id: `DEP${(i + 1).toString().padStart(6, '0')}`,
      deploymentId: `DEPLOY-${Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000}`,
      operationName: `Operation ${['Cyber Shield', 'Digital Guardian', 'Fraud Hunter', 'Data Sentinel', 'Network Watch'][Math.floor(Math.random() * 5)]} ${i + 1}`,
      teamType: ['Cyber Crime Unit', 'Financial Crimes Division', 'Digital Forensics Team', 'Special Investigation Unit', 'Rapid Response Team'][Math.floor(Math.random() * 5)],
      status: ['Deployed', 'Standby', 'Returning', 'Completed', 'Cancelled'][Math.floor(Math.random() * 5)],
      priority: ['Critical', 'High', 'Medium', 'Low'][Math.floor(Math.random() * 4)],
      location: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'][Math.floor(Math.random() * 6)],
      teamLeader: `Leader ${Math.floor(Math.random() * 20) + 1}`,
      teamSize: Math.floor(Math.random() * 8) + 3,
      deployedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      expectedReturn: new Date(Date.now() + Math.random() * 3 * 24 * 60 * 60 * 1000),
      actualReturn: Math.random() > 0.7 ? new Date(Date.now() + Math.random() * 2 * 24 * 60 * 60 * 1000) : null,
      mission: ['ATM Surveillance', 'Cyber Crime Investigation', 'Data Breach Response', 'Fraud Prevention', 'Digital Forensics'][Math.floor(Math.random() * 5)],
      equipment: ['Laptops', 'Mobile Devices', 'Forensic Tools', 'Communication Equipment', 'Surveillance Gear'][Math.floor(Math.random() * 5)],
      budget: Math.floor(Math.random() * 500000) + 50000,
      progress: Math.floor(Math.random() * 100),
      successRate: Math.random(),
      description: `Deployment for ${['cyber crime investigation', 'fraud prevention', 'data breach response', 'digital forensics', 'surveillance operation'][Math.floor(Math.random() * 5)]} in ${['high-risk area', 'commercial district', 'residential area', 'financial center', 'government building'][Math.floor(Math.random() * 5)]}`
    }));

    // Generate deployment analytics
    const analytics = {
      totalDeployments: 89,
      activeDeployments: deploymentsList.filter(d => d.status === 'Deployed').length,
      completedDeployments: deploymentsList.filter(d => d.status === 'Completed').length,
      standbyTeams: deploymentsList.filter(d => d.status === 'Standby').length,
      totalPersonnel: deploymentsList.reduce((sum, d) => sum + d.teamSize, 0),
      totalBudget: deploymentsList.reduce((sum, d) => sum + d.budget, 0),
      averageSuccessRate: deploymentsList.reduce((sum, d) => sum + d.successRate, 0) / deploymentsList.length,
      teamTypes: {
        'Cyber Crime Unit': 23,
        'Financial Crimes Division': 18,
        'Digital Forensics Team': 15,
        'Special Investigation Unit': 12,
        'Rapid Response Team': 8
      },
      statusDistribution: {
        'Deployed': 23,
        'Standby': 15,
        'Returning': 8,
        'Completed': 35,
        'Cancelled': 8
      },
      locationStats: {
        'Delhi': { deployments: 18, success: 15, efficiency: 0.83 },
        'Mumbai': { deployments: 15, success: 12, efficiency: 0.80 },
        'Bangalore': { deployments: 12, success: 10, efficiency: 0.83 },
        'Chennai': { deployments: 10, success: 8, efficiency: 0.80 },
        'Kolkata': { deployments: 8, success: 6, efficiency: 0.75 },
        'Hyderabad': { deployments: 6, success: 5, efficiency: 0.83 }
      },
      monthlyTrends: Array.from({ length: 12 }, (_, i) => ({
        month: new Date(2024, i).toLocaleDateString('en-US', { month: 'short' }),
        deployments: Math.floor(5 + Math.random() * 8),
        completed: Math.floor(4 + Math.random() * 6),
        personnel: Math.floor(20 + Math.random() * 30)
      })),
      equipmentUsage: {
        'Laptops': 89,
        'Mobile Devices': 67,
        'Forensic Tools': 45,
        'Communication Equipment': 34,
        'Surveillance Gear': 23
      }
    };

    setDeployments(deploymentsList);
    setDeploymentData(analytics);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="deployment-loading">
        <div className="deployment-spinner"></div>
        <h3>Loading Team Deployments...</h3>
        <p>Accessing deployment management system</p>
      </div>
    );
  }

  return (
    <div className="team-deployments">
      <div className="deployment-header">
        <h1>🚓 Team Deployments Center</h1>
        <div className="deployment-status">
          <span className="status-indicator active"></span>
          <span>Deployment Management System Active</span>
        </div>
      </div>

      {/* Deployment Metrics */}
      <div className="deployment-metrics">
        <div className="metric-card critical">
          <h3>{deploymentData.totalDeployments}</h3>
          <p>Total Deployments</p>
          <div className="metric-subtitle">All time</div>
        </div>
        
        <div className="metric-card warning">
          <h3>{deploymentData.activeDeployments}</h3>
          <p>Active Deployments</p>
          <div className="metric-subtitle">Currently deployed</div>
        </div>
        
        <div className="metric-card info">
          <h3>{deploymentData.totalPersonnel}</h3>
          <p>Total Personnel</p>
          <div className="metric-subtitle">All teams</div>
        </div>
        
        <div className="metric-card success">
          <h3>₹{(deploymentData.totalBudget / 100000).toFixed(1)}L</h3>
          <p>Total Budget</p>
          <div className="metric-subtitle">Allocated resources</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="deployment-charts">
        <div className="chart-container">
          <h3>Monthly Deployment Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={deploymentData.monthlyTrends || []}>
              <defs>
                <linearGradient id="colorDeployments" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64b5f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#64b5f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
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
              <Area yAxisId="left" type="monotone" dataKey="deployments" stackId="1" stroke="#64b5f6" fill="url(#colorDeployments)" name="Deployments" />
              <Area yAxisId="left" type="monotone" dataKey="completed" stackId="1" stroke="#44ff44" fill="url(#colorCompleted)" name="Completed" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Team Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={Object.entries(deploymentData.teamTypes || {}).map(([type, count]) => ({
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
                {Object.entries(deploymentData.teamTypes || {}).map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Location Performance */}
      <div className="location-performance">
        <h2>🗺️ Location-wise Performance</h2>
        <div className="location-grid">
          {Object.entries(deploymentData.locationStats || {}).map(([location, data]) => (
            <div key={location} className="location-card">
              <h3>{location}</h3>
              <div className="location-metrics">
                <div className="metric">
                  <span className="label">Deployments:</span>
                  <span className="value">{data.deployments}</span>
                </div>
                <div className="metric">
                  <span className="label">Successful:</span>
                  <span className="value success">{data.success}</span>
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

      {/* Equipment Usage */}
      <div className="equipment-usage">
        <h2>🔧 Equipment Usage Statistics</h2>
        <div className="equipment-grid">
          {Object.entries(deploymentData.equipmentUsage || {}).map(([equipment, count]) => (
            <div key={equipment} className="equipment-card">
              <h3>{equipment}</h3>
              <div className="equipment-count">{count}</div>
              <div className="equipment-percentage">
                {((count / deploymentData.totalDeployments) * 100).toFixed(1)}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deployments List */}
      <div className="deployments-list">
        <div className="section-header">
          <h2>📋 Active Deployments</h2>
          <div className="deployment-actions">
            <button className="btn-primary">New Deployment</button>
            <button className="btn-secondary">Generate Report</button>
          </div>
        </div>

        <div className="deployments-table-container">
          <table className="deployments-table">
            <thead>
              <tr>
                <th>Deployment ID</th>
                <th>Operation</th>
                <th>Team Type</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Location</th>
                <th>Team Leader</th>
                <th>Team Size</th>
                <th>Progress</th>
                <th>Budget</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {deployments.slice(0, 20).map(deployment => (
                <tr key={deployment.id} className={`deployment-row ${deployment.priority.toLowerCase()}`}>
                  <td>{deployment.deploymentId}</td>
                  <td className="deployment-operation">{deployment.operationName}</td>
                  <td>{deployment.teamType}</td>
                  <td>
                    <span className={`status-badge ${deployment.status.toLowerCase()}`}>
                      {deployment.status}
                    </span>
                  </td>
                  <td>
                    <span className={`priority-badge ${deployment.priority.toLowerCase()}`}>
                      {deployment.priority}
                    </span>
                  </td>
                  <td>{deployment.location}</td>
                  <td>{deployment.teamLeader}</td>
                  <td>{deployment.teamSize}</td>
                  <td>
                    <div className="progress-container">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${deployment.progress}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">{deployment.progress}%</span>
                    </div>
                  </td>
                  <td>₹{(deployment.budget / 100000).toFixed(1)}L</td>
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

export default TeamDeployments;
