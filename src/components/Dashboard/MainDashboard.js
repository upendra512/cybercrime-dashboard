import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid
} from 'recharts';
import MLPredictionEngine from '../ML/MLPredictionEngine';
import BankingOperations from '../Banking/BankingOperations';
import SamanvayaPortal from '../Samanvaya/SamanvayaPortal';
import CoordinationCenter from '../Coordination/CoordinationCenter';
import IntelligenceReports from '../Reports/IntelligenceReports';
import FraudReportingSystem from '../FraudReporting/FraudReportingSystem';
import AccountManagement from '../AccountManagement/AccountManagement';
import ActiveInvestigations from '../Investigations/ActiveInvestigations';
import TeamDeployments from '../Deployments/TeamDeployments';
import './Dashboard.css';

const MainDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState([]);
  const [mlPredictions, setMlPredictions] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Generate comprehensive dummy data
  useEffect(() => {
    generateDummyData();
  }, []);

  const generateDummyData = () => {
    setLoading(true);
    
    // Generate ATM data
    const atmData = Array.from({ length: 50 }, (_, i) => {
      const banks = ['SBI', 'HDFC', 'ICICI', 'Axis', 'PNB', 'BOI', 'Canara', 'Union Bank'];
      const baseLat = 28.61;
      const baseLon = 77.23;
      
      const lat = baseLat + (Math.random() - 0.5) * 0.1;
      const lon = baseLon + (Math.random() - 0.5) * 0.1;
      const complaints = Math.floor(Math.random() * 20);
      const transactionVolume = Math.floor(Math.random() * 15000) + 1000;
      const fraudIncidents = Math.floor(Math.random() * 10);
      
      // Calculate risk score using ML-like algorithm
      const riskScore = Math.min(1, 
        (complaints / 20) * 0.4 + 
        (fraudIncidents / 10) * 0.4 + 
        (transactionVolume / 15000) * 0.2
      );
      
      return {
        atm_id: `ATM${(i + 1).toString().padStart(3, '0')}`,
        bank: banks[Math.floor(Math.random() * banks.length)],
        lat,
        lon,
        complaints_last24h: complaints,
        transaction_volume: transactionVolume,
        fraud_incidents: fraudIncidents,
        risk_score: riskScore,
        confidence: 0.7 + Math.random() * 0.3,
        predicted_withdrawal_time: new Date(Date.now() + Math.random() * 24 * 60 * 60 * 1000),
        mule_accounts: Math.floor(Math.random() * 5),
        suspicious_patterns: Math.floor(Math.random() * 8)
      };
    });

    // Generate ML predictions
    const predictions = {
      high_risk_zones: [
        { location: 'Connaught Place, Delhi', risk: 0.89, predicted_amount: 850000, confidence: 0.92 },
        { location: 'Andheri West, Mumbai', risk: 0.84, predicted_amount: 720000, confidence: 0.88 },
        { location: 'Koramangala, Bangalore', risk: 0.81, predicted_amount: 680000, confidence: 0.85 },
        { location: 'Park Street, Kolkata', risk: 0.78, predicted_amount: 590000, confidence: 0.82 }
      ],
      time_predictions: Array.from({ length: 24 }, (_, h) => ({
        hour: h,
        risk_level: 0.3 + 0.4 * Math.sin((h - 6) * Math.PI / 12),
        predicted_incidents: Math.floor(5 + 10 * Math.sin((h - 6) * Math.PI / 12)),
        confidence: 0.7 + 0.2 * Math.random()
      })),
      bank_analysis: {
        'SBI': { total_atms: 12, high_risk: 3, predicted_loss: 450000 },
        'HDFC': { total_atms: 8, high_risk: 2, predicted_loss: 320000 },
        'ICICI': { total_atms: 10, high_risk: 4, predicted_loss: 580000 },
        'Axis': { total_atms: 6, high_risk: 1, predicted_loss: 180000 },
        'PNB': { total_atms: 7, high_risk: 2, predicted_loss: 290000 },
        'BOI': { total_atms: 4, high_risk: 1, predicted_loss: 150000 },
        'Canara': { total_atms: 3, high_risk: 1, predicted_loss: 120000 }
      },
      model_accuracy: {
        overall: 0.87,
        risk_prediction: 0.91,
        time_prediction: 0.84,
        amount_prediction: 0.79
      }
    };

    // Generate alerts
    const alertData = atmData
      .filter(atm => atm.risk_score > 0.7)
      .sort((a, b) => b.risk_score - a.risk_score)
      .slice(0, 15)
      .map(atm => ({
        id: `alert_${atm.atm_id}`,
        atm_id: atm.atm_id,
        bank: atm.bank,
        risk_score: atm.risk_score,
        predicted_amount: Math.floor(atm.risk_score * 1000000),
        confidence: atm.confidence,
        timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000),
        status: Math.random() > 0.5 ? 'active' : 'investigating',
        priority: atm.risk_score > 0.85 ? 'critical' : atm.risk_score > 0.75 ? 'high' : 'medium'
      }));

    setData(atmData);
    setMlPredictions(predictions);
    setAlerts(alertData);
    setLoading(false);
  };

  const getRoleBasedTabs = () => {
    const baseTabs = [
      { id: 'overview', label: '📊 Overview', icon: '📊' },
      { id: 'alerts', label: '🚨 Alerts', icon: '🚨' },
      { id: 'map', label: '🗺️ Risk Map', icon: '🗺️' }
    ];

    if (user.userType === 'i4c') {
      return [
        { id: 'overview', label: '📊 I4C Command Center', icon: '📊' },
        { id: 'predictions', label: '🤖 ML Predictions', icon: '🤖' },
        { id: 'samanvaya', label: '🔗 Samanvaya Portal', icon: '🔗' },
        { id: 'coordination', label: '🤝 Cross-Agency Coordination', icon: '🤝' },
        { id: 'reports', label: '📋 Intelligence Reports', icon: '📋' },
        { id: 'alerts', label: '🚨 National Alerts', icon: '🚨' },
        { id: 'map', label: '🗺️ National Risk Map', icon: '🗺️' }
      ];
    } else if (user.userType === 'bank') {
      return [
        { id: 'overview', label: '📊 Banking Dashboard', icon: '📊' },
        { id: 'banking', label: '🏦 Banking Operations', icon: '🏦' },
        { id: 'fraud-reporting', label: '📝 Fraud Reporting System', icon: '📝' },
        { id: 'accounts', label: '👥 Account Management', icon: '👥' },
        { id: 'alerts', label: '🚨 Bank Alerts', icon: '🚨' },
        { id: 'map', label: '🗺️ ATM Risk Map', icon: '🗺️' }
      ];
    } else if (user.userType === 'lea') {
      return [
        { id: 'overview', label: '📊 LEA Command Center', icon: '📊' },
        { id: 'investigations', label: '🔍 Active Investigations', icon: '🔍' },
        { id: 'deployments', label: '🚓 Team Deployments', icon: '🚓' },
        { id: 'samanvaya', label: '🔗 Samanvaya Data', icon: '🔗' },
        { id: 'alerts', label: '🚨 LEA Alerts', icon: '🚨' },
        { id: 'map', label: '🗺️ Jurisdiction Map', icon: '🗺️' }
      ];
    }
    return baseTabs;
  };

  const renderOverview = () => {
    if (user.userType === 'i4c') {
      return (
        <div className="overview-section">
          <div className="role-header">
            <h1>🛡️ I4C Command Center</h1>
            <p>National Cyber Crime Coordination Centre - Centralized Intelligence Hub</p>
          </div>
          <div className="metrics-grid">
            <div className="metric-card critical">
              <div className="metric-header">
                <h3>8,247</h3>
                <span className="trend-indicator negative">+12%</span>
              </div>
              <p>Daily Complaints</p>
              <div className="metric-subtitle">Samanvaya Portal</div>
            </div>
            
            <div className="metric-card warning">
              <div className="metric-header">
                <h3>156</h3>
                <span className="trend-indicator negative">+8%</span>
              </div>
              <p>Active Investigations</p>
              <div className="metric-subtitle">Cross-agency coordination</div>
            </div>
            
            <div className="metric-card info">
              <div className="metric-header">
                <h3>₹2.4L</h3>
                <span className="trend-indicator negative">+15%</span>
              </div>
              <p>Predicted Loss (24h)</p>
              <div className="metric-subtitle">ML-based forecasting</div>
            </div>
            
            <div className="metric-card success">
              <div className="metric-header">
                <h3>87%</h3>
                <span className="trend-indicator positive">+3%</span>
              </div>
              <p>System Accuracy</p>
              <div className="metric-subtitle">Prediction confidence</div>
            </div>
          </div>
        </div>
      );
    } else if (user.userType === 'bank') {
      return (
        <div className="overview-section">
          <div className="role-header">
            <h1>🏦 Banking Operations Center</h1>
            <p>Citizen Financial Cyber Fraud Reporting and Management System</p>
          </div>
          <div className="metrics-grid">
            <div className="metric-card critical">
              <div className="metric-header">
                <h3>342</h3>
                <span className="trend-indicator negative">+18%</span>
              </div>
              <p>Suspicious Accounts</p>
              <div className="metric-subtitle">Under monitoring</div>
            </div>
            
            <div className="metric-card warning">
              <div className="metric-header">
                <h3>₹1.8L</h3>
                <span className="trend-indicator negative">+22%</span>
              </div>
              <p>Blocked Amount</p>
              <div className="metric-subtitle">Prevented fraud</div>
            </div>
            
            <div className="metric-card info">
              <div className="metric-header">
                <h3>1,247</h3>
                <span className="trend-indicator positive">-5%</span>
              </div>
              <p>Fraud Reports</p>
              <div className="metric-subtitle">Last 24 hours</div>
            </div>
            
            <div className="metric-card success">
              <div className="metric-header">
                <h3>94%</h3>
                <span className="trend-indicator positive">+2%</span>
              </div>
              <p>Recovery Rate</p>
              <div className="metric-subtitle">Fund recovery success</div>
            </div>
          </div>
        </div>
      );
    } else if (user.userType === 'lea') {
      return (
        <div className="overview-section">
          <div className="role-header">
            <h1>👮‍♂️ LEA Command Center</h1>
            <p>Law Enforcement Agency - Investigation and Deployment Coordination</p>
          </div>
          <div className="metrics-grid">
            <div className="metric-card critical">
              <div className="metric-header">
                <h3>23</h3>
                <span className="trend-indicator negative">+15%</span>
              </div>
              <p>Active Cases</p>
              <div className="metric-subtitle">Under investigation</div>
            </div>
            
            <div className="metric-card warning">
              <div className="metric-header">
                <h3>8</h3>
                <span className="trend-indicator negative">+33%</span>
              </div>
              <p>Deployed Teams</p>
              <div className="metric-subtitle">Field operations</div>
            </div>
            
            <div className="metric-card info">
              <div className="metric-header">
                <h3>156</h3>
                <span className="trend-indicator positive">-8%</span>
              </div>
              <p>Evidence Items</p>
              <div className="metric-subtitle">Collected today</div>
            </div>
            
            <div className="metric-card success">
              <div className="metric-header">
                <h3>78%</h3>
                <span className="trend-indicator positive">+5%</span>
              </div>
              <p>Case Resolution</p>
              <div className="metric-subtitle">Success rate</div>
            </div>
          </div>
        </div>
      );
    }
    
    // Default overview
    return (
      <div className="overview-section">
        <div className="metrics-grid">
          <div className="metric-card critical">
            <div className="metric-header">
              <h3>{alerts.filter(a => a.priority === 'critical').length}</h3>
              <span className="trend-indicator negative">+12%</span>
            </div>
            <p>Critical Alerts</p>
            <div className="metric-subtitle">Immediate action required</div>
          </div>
          
          <div className="metric-card warning">
            <div className="metric-header">
              <h3>{alerts.filter(a => a.priority === 'high').length}</h3>
              <span className="trend-indicator negative">+8%</span>
            </div>
            <p>High Risk ATMs</p>
            <div className="metric-subtitle">Monitor closely</div>
          </div>
          
          <div className="metric-card info">
            <div className="metric-header">
              <h3>₹{(mlPredictions.high_risk_zones?.reduce((sum, zone) => sum + zone.predicted_amount, 0) / 100000).toFixed(1)}L</h3>
              <span className="trend-indicator negative">+15%</span>
            </div>
            <p>Predicted Loss</p>
            <div className="metric-subtitle">Next 24 hours</div>
          </div>
          
          <div className="metric-card success">
            <div className="metric-header">
              <h3>{(mlPredictions.model_accuracy?.overall * 100).toFixed(1)}%</h3>
              <span className="trend-indicator positive">+3%</span>
            </div>
            <p>ML Accuracy</p>
            <div className="metric-subtitle">Prediction confidence</div>
          </div>
        </div>

        <div className="charts-grid">
          <div className="chart-container">
            <h3>Risk Distribution by Bank</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={Object.entries(mlPredictions.bank_analysis || {}).map(([bank, data]) => ({
                    name: bank,
                    value: data.high_risk,
                    color: `hsl(${Math.random() * 360}, 70%, 50%)`
                  }))}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {Object.entries(mlPredictions.bank_analysis || {}).map((_, index) => (
                    <Cell key={`cell-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <h3>24-Hour Risk Prediction</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mlPredictions.time_predictions || []}>
                <defs>
                  <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ff4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="risk_level" stroke="#ff4444" fillOpacity={1} fill="url(#colorRisk)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  // Removed unused renderMLPredictions function

  const renderAlerts = () => (
    <div className="alerts-section">
      <div className="alerts-header">
        <h2>🚨 Real-time Alerts & Notifications</h2>
        <div className="alert-actions">
          <button className="btn-primary">Send Alert to All Banks</button>
          <button className="btn-secondary">Deploy Surveillance Teams</button>
        </div>
      </div>

      <div className="alert-summary">
        <div className="summary-card critical">
          <h3>{alerts.filter(a => a.priority === 'critical').length}</h3>
          <p>Critical Alerts</p>
        </div>
        <div className="summary-card warning">
          <h3>{alerts.filter(a => a.priority === 'high').length}</h3>
          <p>High Priority</p>
        </div>
        <div className="summary-card info">
          <h3>{alerts.filter(a => a.priority === 'medium').length}</h3>
          <p>Medium Priority</p>
        </div>
      </div>

      <div className="alert-table-container">
        <table className="alert-table">
          <thead>
            <tr>
              <th>Priority</th>
              <th>ATM ID</th>
              <th>Bank</th>
              <th>Risk Score</th>
              <th>Predicted Amount</th>
              <th>Confidence</th>
              <th>Timestamp</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map(alert => (
              <tr key={alert.id} className={`alert-row ${alert.priority}`}>
                <td>
                  <span className={`priority-badge ${alert.priority}`}>
                    {alert.priority.toUpperCase()}
                  </span>
                </td>
                <td>{alert.atm_id}</td>
                <td>{alert.bank}</td>
                <td>{(alert.risk_score * 100).toFixed(1)}%</td>
                <td>₹{(alert.predicted_amount / 100000).toFixed(1)}L</td>
                <td>{(alert.confidence * 100).toFixed(1)}%</td>
                <td>{alert.timestamp.toLocaleTimeString()}</td>
                <td>
                  <button className="btn-small primary">Investigate</button>
                  <button className="btn-small danger">Block ATM</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderMap = () => (
    <div className="map-section">
      <h2>🗺️ Geospatial Risk Analysis</h2>
      <div className="map-container">
        <MapContainer 
          center={[28.61, 77.23]} 
          zoom={11} 
          style={{ height: '600px', width: '100%', borderRadius: '15px' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {data.map((atm) => {
            const color = atm.risk_score > 0.8 ? '#ff4444' :
                         atm.risk_score > 0.6 ? '#ffaa00' : '#44ff44';
            const radius = 5 + atm.risk_score * 15;
            
            return (
              <CircleMarker
                key={atm.atm_id}
                center={[atm.lat, atm.lon]}
                pathOptions={{
                  fillColor: color,
                  color: color,
                  weight: 2,
                  opacity: 0.8,
                  fillOpacity: 0.6
                }}
                radius={radius}
              >
                <Popup>
                  <div className="popup-content">
                    <h3>{atm.atm_id}</h3>
                    <p><strong>Bank:</strong> {atm.bank}</p>
                    <p><strong>Risk Score:</strong> {(atm.risk_score * 100).toFixed(1)}%</p>
                    <p><strong>Complaints:</strong> {atm.complaints_last24h}</p>
                    <p><strong>Fraud Incidents:</strong> {atm.fraud_incidents}</p>
                    <p><strong>Predicted Withdrawal:</strong> {atm.predicted_withdrawal_time.toLocaleString()}</p>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="spinner-large"></div>
          <h2>Loading Intelligence Dashboard...</h2>
          <p>Initializing ML models and data analysis</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">🛡️</span>
            <div>
              <h1>SafeYatra - Cybercrime Intelligence Portal</h1>
              <p>Welcome, {user.name}</p>
            </div>
          </div>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-type">{user.userType.toUpperCase()}</span>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <nav className="dashboard-nav">
        {getRoleBasedTabs().map(tab => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="dashboard-main">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'predictions' && <MLPredictionEngine />}
        {activeTab === 'samanvaya' && <SamanvayaPortal />}
        {activeTab === 'alerts' && renderAlerts()}
        {activeTab === 'map' && renderMap()}
        {activeTab === 'coordination' && <CoordinationCenter />}
        {activeTab === 'reports' && <IntelligenceReports />}
        {activeTab === 'banking' && <BankingOperations />}
        {activeTab === 'fraud-reporting' && <FraudReportingSystem />}
        {activeTab === 'accounts' && <AccountManagement />}
        {activeTab === 'investigations' && <ActiveInvestigations />}
        {activeTab === 'deployments' && <TeamDeployments />}
      </main>
    </div>
  );
};

export default MainDashboard;
