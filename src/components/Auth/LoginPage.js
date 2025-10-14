import React, { useState } from 'react';
import './Auth.css';
import logo from '../../logo.png';
const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'lea'
  });
  const [isLoading, setIsLoading] = useState(false);

  const userTypes = [
    { value: 'lea', label: 'Law Enforcement Agency (LEA)', icon: '👮‍♂️', description: 'Access to Samanvaya Portal data, investigation tools, and deployment coordination' },
    { value: 'i4c', label: 'Indian Cyber Crime Coordination Centre (I4C)', icon: '🛡️', description: 'Full access to cybercrime reporting portal, intelligence sharing, and system coordination' },
    { value: 'bank', label: 'Banking & Financial Institution', icon: '🏦', description: 'Access to Citizen Financial Cyber Fraud Reporting and Management System' },
    { value: 'admin', label: 'System Administrator', icon: '⚙️', description: 'Full system access, user management, and configuration control' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      onLogin({
        userType: formData.userType,
        email: formData.email,
        name: `${formData.userType.toUpperCase()} User`,
        permissions: getUserPermissions(formData.userType)
      });
      setIsLoading(false);
    }, 1500);
  };

  const getUserPermissions = (userType) => {
    const permissions = {
      lea: ['view_alerts', 'deploy_teams', 'investigate', 'generate_reports'],
      i4c: ['view_all', 'coordinate', 'send_alerts', 'manage_system', 'generate_reports'],
      bank: ['view_bank_data', 'receive_alerts', 'block_accounts', 'report_fraud'],
      admin: ['full_access', 'manage_users', 'system_config', 'view_logs']
    };
    return permissions[userType] || [];
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <img src={logo} alt="SafeYatra Team Logo" className="team-logo" />
            <h1 className="team-name">SafeYatra</h1>
            <h2 className="portal-title">Cybercrime Intelligence Portal</h2>
            <p className="portal-subtitle">Secure Access for Authorized Personnel</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Select Organization Type</label>
            <div className="user-type-selector">
              {userTypes.map(type => (
                <div
                  key={type.value}
                  className={`user-type-option ${formData.userType === type.value ? 'selected' : ''}`}
                  onClick={() => setFormData({...formData, userType: type.value})}
                >
                  <span className="user-type-icon">{type.icon}</span>
                  <div className="user-type-content">
                    <span className="user-type-label">{type.label}</span>
                    <span className="user-type-description">{type.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Enter your official email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="auth-submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Authenticating...
              </>
            ) : (
              'Access Portal'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>🔒 SafeYatra | Secure Government Portal | Authorized Access Only</p>
          <p>For technical support, contact: support@safeyatra.gov.in</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
