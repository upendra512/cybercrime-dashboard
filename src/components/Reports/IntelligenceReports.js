import React, { useState, useEffect } from 'react';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from 'recharts';
import './IntelligenceReports.css';

const IntelligenceReports = () => {
  const [reportsData, setReportsData] = useState({});
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateReportsData();
  }, []);

  const generateReportsData = () => {
    setLoading(true);
    
    // Generate intelligence reports data
    const reportsList = Array.from({ length: 30 }, (_, i) => ({
      id: `RPT${(i + 1).toString().padStart(6, '0')}`,
      title: `Intelligence Report ${i + 1}: ${['Cyber Threat Analysis', 'Financial Fraud Patterns', 'Cross-Border Operations', 'Data Breach Investigation', 'Network Security Assessment'][Math.floor(Math.random() * 5)]}`,
      type: ['Threat Assessment', 'Operational Intelligence', 'Strategic Analysis', 'Tactical Report', 'Situational Awareness'][Math.floor(Math.random() * 5)],
      classification: ['Top Secret', 'Secret', 'Confidential', 'Restricted', 'Unclassified'][Math.floor(Math.random() * 5)],
      priority: ['Critical', 'High', 'Medium', 'Low'][Math.floor(Math.random() * 4)],
      status: ['Draft', 'Under Review', 'Approved', 'Published', 'Archived'][Math.floor(Math.random() * 5)],
      author: ['I4C Intelligence Unit', 'Delhi Cyber Cell', 'Mumbai Police Cyber Wing', 'CBI Cyber Crime Division', 'NIA Cyber Intelligence'][Math.floor(Math.random() * 5)],
      createdDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
      lastModified: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      pages: Math.floor(Math.random() * 50) + 10,
      attachments: Math.floor(Math.random() * 8),
      views: Math.floor(Math.random() * 500) + 50,
      downloads: Math.floor(Math.random() * 100) + 10,
      tags: ['Cyber Crime', 'Financial Fraud', 'Data Breach', 'Phishing', 'Malware', 'Social Engineering'].slice(0, Math.floor(Math.random() * 3) + 1)
    }));

    // Generate reports analytics
    const analytics = {
      totalReports: 1247,
      publishedReports: reportsList.filter(r => r.status === 'Published').length,
      draftReports: reportsList.filter(r => r.status === 'Draft').length,
      criticalReports: reportsList.filter(r => r.priority === 'Critical').length,
      totalViews: reportsList.reduce((sum, r) => sum + r.views, 0),
      totalDownloads: reportsList.reduce((sum, r) => sum + r.downloads, 0),
      averagePages: Math.floor(reportsList.reduce((sum, r) => sum + r.pages, 0) / reportsList.length),
      reportTypes: {
        'Threat Assessment': 456,
        'Operational Intelligence': 342,
        'Strategic Analysis': 234,
        'Tactical Report': 156,
        'Situational Awareness': 59
      },
      classificationDistribution: {
        'Top Secret': 89,
        'Secret': 234,
        'Confidential': 456,
        'Restricted': 312,
        'Unclassified': 156
      },
      monthlyTrends: Array.from({ length: 12 }, (_, i) => ({
        month: new Date(2024, i).toLocaleDateString('en-US', { month: 'short' }),
        reports: Math.floor(80 + Math.random() * 40),
        views: Math.floor(2000 + Math.random() * 1000),
        downloads: Math.floor(500 + Math.random() * 200)
      })),
      topAuthors: {
        'I4C Intelligence Unit': { reports: 234, views: 12345, rating: 4.8 },
        'Delhi Cyber Cell': { reports: 189, views: 9876, rating: 4.6 },
        'Mumbai Police Cyber Wing': { reports: 156, views: 8765, rating: 4.5 },
        'CBI Cyber Crime Division': { reports: 134, views: 7654, rating: 4.7 },
        'NIA Cyber Intelligence': { reports: 98, views: 6543, rating: 4.4 }
      }
    };

    setReports(reportsList);
    setReportsData(analytics);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="reports-loading">
        <div className="reports-spinner"></div>
        <h3>Loading Intelligence Reports...</h3>
        <p>Accessing classified intelligence database</p>
      </div>
    );
  }

  return (
    <div className="intelligence-reports">
      <div className="reports-header">
        <h1>📋 Intelligence Reports Center</h1>
        <div className="reports-status">
          <span className="status-indicator active"></span>
          <span>Secure Intelligence Database Connected</span>
        </div>
      </div>

      {/* Reports Metrics */}
      <div className="reports-metrics">
        <div className="metric-card critical">
          <h3>{reportsData.totalReports?.toLocaleString()}</h3>
          <p>Total Reports</p>
          <div className="metric-subtitle">All classifications</div>
        </div>
        
        <div className="metric-card warning">
          <h3>{reportsData.publishedReports}</h3>
          <p>Published Reports</p>
          <div className="metric-subtitle">Available for access</div>
        </div>
        
        <div className="metric-card info">
          <h3>{reportsData.criticalReports}</h3>
          <p>Critical Reports</p>
          <div className="metric-subtitle">High priority intelligence</div>
        </div>
        
        <div className="metric-card success">
          <h3>{reportsData.totalViews?.toLocaleString()}</h3>
          <p>Total Views</p>
          <div className="metric-subtitle">Intelligence consumption</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="reports-charts">
        <div className="chart-container">
          <h3>Monthly Report Generation</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={reportsData.monthlyTrends || []}>
              <defs>
                <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#64b5f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#64b5f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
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
              <Area yAxisId="left" type="monotone" dataKey="reports" stackId="1" stroke="#64b5f6" fill="url(#colorReports)" name="Reports" />
              <Area yAxisId="right" type="monotone" dataKey="views" stackId="2" stroke="#44ff44" fill="url(#colorViews)" name="Views" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Report Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={Object.entries(reportsData.reportTypes || {}).map(([type, count]) => ({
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
                {Object.entries(reportsData.reportTypes || {}).map((_, index) => (
                  <Cell key={`cell-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Classification Analysis */}
      <div className="classification-analysis">
        <h2>🔒 Classification Analysis</h2>
        <div className="classification-grid">
          {Object.entries(reportsData.classificationDistribution || {}).map(([classification, count]) => (
            <div key={classification} className="classification-card">
              <h3>{classification}</h3>
              <div className="classification-metrics">
                <div className="metric">
                  <span className="label">Reports:</span>
                  <span className="value">{count}</span>
                </div>
                <div className="metric">
                  <span className="label">Percentage:</span>
                  <span className="value">{(count / reportsData.totalReports * 100).toFixed(1)}%</span>
                </div>
                <div className="metric">
                  <span className="label">Access Level:</span>
                  <span className={`access-level ${classification.toLowerCase().replace(' ', '-')}`}>
                    {classification === 'Top Secret' ? 'Highest' : 
                     classification === 'Secret' ? 'High' :
                     classification === 'Confidential' ? 'Medium' :
                     classification === 'Restricted' ? 'Limited' : 'Open'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Authors */}
      <div className="top-authors">
        <h2>👥 Top Intelligence Authors</h2>
        <div className="authors-grid">
          {Object.entries(reportsData.topAuthors || {}).map(([author, data]) => (
            <div key={author} className="author-card">
              <h3>{author}</h3>
              <div className="author-metrics">
                <div className="metric">
                  <span className="label">Reports:</span>
                  <span className="value">{data.reports}</span>
                </div>
                <div className="metric">
                  <span className="label">Views:</span>
                  <span className="value">{data.views.toLocaleString()}</span>
                </div>
                <div className="metric">
                  <span className="label">Rating:</span>
                  <span className="value rating">{data.rating}/5.0</span>
                </div>
                <div className="metric">
                  <span className="label">Performance:</span>
                  <div className="performance-bar">
                    <div 
                      className="performance-fill" 
                      style={{ width: `${(data.rating / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reports List */}
      <div className="reports-list">
        <div className="section-header">
          <h2>📄 Recent Intelligence Reports</h2>
          <div className="report-actions">
            <button className="btn-primary">Generate New Report</button>
            <button className="btn-secondary">Export All</button>
          </div>
        </div>

        <div className="reports-table-container">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Title</th>
                <th>Type</th>
                <th>Classification</th>
                <th>Priority</th>
                <th>Author</th>
                <th>Status</th>
                <th>Created</th>
                <th>Views</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.slice(0, 20).map(report => (
                <tr key={report.id} className={`report-row ${report.priority.toLowerCase()}`}>
                  <td>{report.id}</td>
                  <td className="report-title">{report.title}</td>
                  <td>{report.type}</td>
                  <td>
                    <span className={`classification-badge ${report.classification.toLowerCase().replace(' ', '-')}`}>
                      {report.classification}
                    </span>
                  </td>
                  <td>
                    <span className={`priority-badge ${report.priority.toLowerCase()}`}>
                      {report.priority}
                    </span>
                  </td>
                  <td>{report.author}</td>
                  <td>
                    <span className={`status-badge ${report.status.toLowerCase().replace(' ', '-')}`}>
                      {report.status}
                    </span>
                  </td>
                  <td>{report.createdDate.toLocaleDateString()}</td>
                  <td>{report.views}</td>
                  <td>
                    <button className="btn-small primary">View</button>
                    <button className="btn-small secondary">Download</button>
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

export default IntelligenceReports;
