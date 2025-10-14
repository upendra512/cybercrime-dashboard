import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from "recharts";
import { Shield, Bell, Download, AlertTriangle, MapPin, Activity, TrendingUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.png";

interface ATMData {
  atm_id: string;
  bank: string;
  lat: number;
  lon: number;
  complaints_last24h: number;
  transaction_volume: number;
  fraud_incidents: number;
  risk_score: number;
  confidence: number;
}

interface Analytics {
  summary: {
    total_atms: number;
    high_risk: number;
    medium_risk: number;
    low_risk: number;
    avg_risk_score: number;
    last_updated: string;
  };
  bank_analysis: any;
  hourly_patterns: Array<{ hour: number; avg_risk: number; atm_activity: number }>;
}

const Index = () => {
  const [data, setData] = useState<ATMData[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedBank, setSelectedBank] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');
  const [deployedAtmIds, setDeployedAtmIds] = useState<Set<string>>(new Set());
  const [blockedAtmIds, setBlockedAtmIds] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  useEffect(() => {
    setLoading(true);
    
    // Generate mock data
    const generateMockData = () => {
      const banks = ["SBI", "HDFC", "ICICI", "Axis", "PNB", "BOI", "Canara", "Union Bank"];
      const baseLat = 28.61;
      const baseLon = 77.23;
      const numAtms = 80;

      const randomNormal = (mean = 0, std = 1) => {
        const u = 1 - Math.random();
        const v = 1 - Math.random();
        return mean + std * Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
      };

      const items = Array.from({ length: numAtms }).map((_, i) => {
        const lat = baseLat + randomNormal(0, 0.045);
        const lon = baseLon + randomNormal(0, 0.045);
        const complaints = Math.max(0, Math.round(Math.random() * 15 + Math.sin((i % 24) / 24 * Math.PI * 2) * 4));
        const transactionVolume = Math.max(100, Math.round(Math.random() * 12000));
        const fraudIncidents = Math.max(0, Math.round(Math.random() * 8));
        const bank = banks[Math.floor(Math.random() * banks.length)];

        return {
          atm_id: `ATM${(i + 1).toString().padStart(3, '0')}`,
          bank,
          lat,
          lon,
          complaints_last24h: complaints,
          transaction_volume: transactionVolume,
          fraud_incidents: fraudIncidents,
          risk_score: 0,
          confidence: 0
        };
      });

      return items.map(r => {
        const ruleScore = Math.min(1,
          Math.min(0.45, r.complaints_last24h / 20) +
          Math.min(0.3, r.transaction_volume / 10000) +
          Math.min(0.25, r.fraud_incidents / 5)
        );
        const noise = Math.random() * 0.15;
        const risk = Math.max(0, Math.min(1, 0.7 * ruleScore + 0.3 * noise));
        const confidence = 1 - Math.abs(risk - 0.5) * 2;
        return { ...r, risk_score: risk, confidence };
      });
    };

    const computeAnalytics = (rows: ATMData[]) => {
      const high = rows.filter(r => r.risk_score > 0.7).length;
      const med = rows.filter(r => r.risk_score > 0.4 && r.risk_score <= 0.7).length;
      const low = rows.filter(r => r.risk_score <= 0.4).length;
      const avg = rows.reduce((s, r) => s + r.risk_score, 0) / (rows.length || 1);

      const hourlyPatterns = Array.from({ length: 24 }).map((_, h) => ({
        hour: h,
        avg_risk: +(0.3 + 0.4 * Math.sin((2 * Math.PI * h) / 24)).toFixed(3),
        atm_activity: Math.round(50 * (1 + 0.5 * Math.sin((2 * Math.PI * h) / 24)))
      }));

      return {
        summary: {
          total_atms: rows.length,
          high_risk: high,
          medium_risk: med,
          low_risk: low,
          avg_risk_score: +avg.toFixed(3),
          last_updated: new Date().toISOString()
        },
        bank_analysis: {},
        hourly_patterns: hourlyPatterns
      };
    };

    const rows = generateMockData();
    setData(rows);
    setAnalytics(computeAnalytics(rows));
    setLoading(false);
  }, []);

  const handleSendAlertAllBanks = () => {
    toast({
      title: "Alerts Dispatched",
      description: "Notifications sent to all banking institutions",
    });
  };

  const handleDeploySurveillance = () => {
    const idsToDeploy = data
      .filter(d => d.risk_score > 0.7)
      .slice(0, 10)
      .map(d => d.atm_id);
    setDeployedAtmIds(prev => new Set([...prev, ...idsToDeploy]));
    toast({
      title: "Teams Deployed",
      description: `Surveillance activated at ${idsToDeploy.length} high-risk locations`,
    });
  };

  const handleGenerateReport = () => {
    const report = {
      generated_at: new Date().toISOString(),
      summary: analytics?.summary || {},
      filters: { bank: selectedBank, risk: riskFilter }
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'intelligence_report.json';
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Report Generated",
      description: "Intelligence report downloaded successfully",
    });
  };

  const handleBlockAtm = (atmId: string) => {
    setBlockedAtmIds(prev => new Set([...prev, atmId]));
    toast({
      title: "ATM Blocked",
      description: `${atmId} has been flagged and blocked`,
      variant: "destructive"
    });
  };

  // Filter data
  const filteredData = data.filter(d => {
    const bankMatch = selectedBank === 'all' || d.bank === selectedBank;
    const riskMatch = riskFilter === 'all' || 
      (riskFilter === 'high' && d.risk_score > 0.7) ||
      (riskFilter === 'medium' && d.risk_score > 0.4 && d.risk_score <= 0.7) ||
      (riskFilter === 'low' && d.risk_score <= 0.4);
    return bankMatch && riskMatch;
  });

  const highRisk = filteredData.filter(d => d.risk_score > 0.7);
  const mediumRisk = filteredData.filter(d => d.risk_score > 0.4 && d.risk_score <= 0.7);
  const lowRisk = filteredData.filter(d => d.risk_score <= 0.4);

  const COLORS = {
    high: '#ff4444',
    medium: '#ffaa00', 
    low: '#44ff44'
  };

  const pieData = [
    { name: 'High Risk', value: highRisk.length, color: COLORS.high },
    { name: 'Medium Risk', value: mediumRisk.length, color: COLORS.medium },
    { name: 'Low Risk', value: lowRisk.length, color: COLORS.low }
  ];

  const uniqueBanks = Array.from(new Set(data.map(d => d.bank)));

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <Shield className="w-16 h-16 text-primary animate-pulse mb-4" />
          <h2 className="text-3xl font-bold mb-2">Loading Cybercrime Intelligence...</h2>
          <p className="text-muted-foreground">Analyzing risk patterns and generating insights</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-top">
          <div className="header-logo">
            <img src={logo} alt="SafeYatra Logo" className="logo-img" />
            <div>
              <h1 className="header-title">SafeYatra Cybercrime Predictive Analytics Framework</h1>
              <p className="header-subtitle">Advanced ML-powered system for proactive cybercrime intervention</p>
            </div>
          </div>
        </div>
        <div className="header-stats">
          <span className="stat-badge">📊 {data.length} ATMs Monitored</span>
          <span className="stat-badge">⚠️ {highRisk.length} High Risk</span>
          <span className="stat-badge">🔄 Real-time Updates</span>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="tab-navigation">
        <button 
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button 
          className={`tab-btn ${activeTab === 'heatmap' ? 'active' : ''}`}
          onClick={() => setActiveTab('heatmap')}
        >
          🗺️ Risk Heatmap
        </button>
        <button 
          className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          📈 Analytics
        </button>
        <button 
          className={`tab-btn ${activeTab === 'alerts' ? 'active' : ''}`}
          onClick={() => setActiveTab('alerts')}
        >
          🚨 Alerts
        </button>
      </nav>

      {/* Filters */}
      <div className="filters">
        <select 
          className="filter-select"
          value={selectedBank}
          onChange={(e) => setSelectedBank(e.target.value)}
        >
          <option value="all">🏦 All Banks</option>
          {uniqueBanks.map(bank => (
            <option key={bank} value={bank}>{bank}</option>
          ))}
        </select>
        
        <select 
          className="filter-select"
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
        >
          <option value="all">🎯 All Risk Levels</option>
          <option value="high">🔴 High Risk</option>
          <option value="medium">🟡 Medium Risk</option>
          <option value="low">🟢 Low Risk</option>
        </select>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="dashboard-section">
          <div className="metrics-grid">
            <div className="metric-card critical">
              <h4>{highRisk.length}</h4>
              <p>Critical Alerts</p>
            </div>
            <div className="metric-card warning">
              <h4>{mediumRisk.length}</h4>
              <p>Medium Risk</p>
            </div>
            <div className="metric-card info">
              <h4>{lowRisk.length}</h4>
              <p>Low Risk</p>
            </div>
            <div className="metric-card info">
              <h4>{(analytics?.summary.avg_risk_score * 100 || 0).toFixed(1)}%</h4>
              <p>Avg Risk Score</p>
            </div>
          </div>

          <div className="content-grid">
            <div className="card-section">
              <h2>🎯 Risk Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={entry => `${entry.name}: ${entry.value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="card-section">
              <h2>📊 24-Hour Risk Pattern</h2>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={analytics?.hourly_patterns || []}>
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
                  <Area type="monotone" dataKey="avg_risk" stroke="#ff4444" fillOpacity={1} fill="url(#colorRisk)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Heatmap Tab */}
      {activeTab === 'heatmap' && (
        <div className="heatmap-section">
          <div className="map-container-wrapper">
            <MapContainer 
              center={[28.61, 77.23]} 
              zoom={11} 
              style={{ height: '600px', width: '100%', borderRadius: '15px' }}
              // @ts-ignore
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                // @ts-ignore
              />
              {filteredData.map((atm) => {
                const color = atm.risk_score > 0.7 ? COLORS.high :
                             atm.risk_score > 0.4 ? COLORS.medium :
                             COLORS.low;
                const radius = 5 + atm.risk_score * 10;
                
                return (
                  // @ts-ignore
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
                        {deployedAtmIds.has(atm.atm_id) && (
                          <Badge className="mt-2">🚓 Squad Deployed</Badge>
                        )}
                        {blockedAtmIds.has(atm.atm_id) && (
                          <Badge variant="destructive" className="mt-2">🚫 Blocked</Badge>
                        )}
                      </div>
                    </Popup>
                  </CircleMarker>
                );
              })}
            </MapContainer>
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="analytics-section-tab">
          <div className="charts-grid">
            <div className="card-section">
              <h2>📊 ATM Activity Pattern</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analytics?.hourly_patterns || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="atm_activity" fill="#3498db" name="ATM Activity" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card-section">
              <h2>📈 Risk Trend Analysis</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={analytics?.hourly_patterns || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="avg_risk" stroke="#ff4444" strokeWidth={2} name="Average Risk" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="action-panel">
            <h2>🎯 Quick Actions</h2>
            <div className="action-buttons-grid">
              <Button onClick={handleSendAlertAllBanks} className="action-button">
                <Bell className="mr-2" /> Send Bank Alerts
              </Button>
              <Button onClick={handleDeploySurveillance} className="action-button deploy">
                <MapPin className="mr-2" /> Deploy Surveillance
              </Button>
              <Button onClick={handleGenerateReport} className="action-button">
                <Download className="mr-2" /> Generate Report
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Alerts Tab */}
      {activeTab === 'alerts' && (
        <div className="alerts-section-tab">
          <div className="alert-header">
            <h2>🚨 High-Risk ATM Alerts</h2>
            <p>Top {highRisk.length} locations requiring immediate attention</p>
          </div>
          
          <div className="alert-table-container">
            <table className="alert-table">
              <thead>
                <tr>
                  <th>ATM ID</th>
                  <th>Bank</th>
                  <th>Location</th>
                  <th>Risk Score</th>
                  <th>Complaints</th>
                  <th>Fraud Cases</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {highRisk.slice(0, 20).map((atm) => (
                  <tr key={atm.atm_id} className={blockedAtmIds.has(atm.atm_id) ? 'blocked-row' : ''}>
                    <td className="font-semibold">{atm.atm_id}</td>
                    <td>{atm.bank}</td>
                    <td>{atm.lat.toFixed(4)}, {atm.lon.toFixed(4)}</td>
                    <td>
                      <span className="risk-badge high">
                        {(atm.risk_score * 100).toFixed(1)}%
                      </span>
                    </td>
                    <td>{atm.complaints_last24h}</td>
                    <td>{atm.fraud_incidents}</td>
                    <td>
                      {deployedAtmIds.has(atm.atm_id) && (
                        <Badge variant="outline" className="status-badge deployed">
                          🚓 Deployed
                        </Badge>
                      )}
                      {blockedAtmIds.has(atm.atm_id) && (
                        <Badge variant="destructive" className="status-badge">
                          🚫 Blocked
                        </Badge>
                      )}
                      {!deployedAtmIds.has(atm.atm_id) && !blockedAtmIds.has(atm.atm_id) && (
                        <Badge variant="secondary">Pending</Badge>
                      )}
                    </td>
                    <td>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleBlockAtm(atm.atm_id)}
                        disabled={blockedAtmIds.has(atm.atm_id)}
                      >
                        Block ATM
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
