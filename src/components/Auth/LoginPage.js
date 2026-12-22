import React from 'react';
import './Auth.css';
import logo from '../../logo.png';

const LoginPage = ({ onLogin }) => {
  const userTypes = [
    { value: 'lea', label: 'Law Enforcement Agency (LEA)', icon: '👮‍♂️', description: 'Access to Samanvaya Portal data, investigation tools, and deployment coordination' },
    { value: 'i4c', label: 'Indian Cyber Crime Coordination Centre (I4C)', icon: '🛡️', description: 'Full access to cybercrime reporting portal, intelligence sharing, and system coordination' },
    { value: 'bank', label: 'Banking & Financial Institution', icon: '🏦', description: 'Access to Citizen Financial Cyber Fraud Reporting and Management System' },
    { value: 'admin', label: 'System Administrator', icon: '⚙️', description: 'Full system access, user management, and configuration control' }
  ];

  const handleInstantLogin = (userType) => {
    const selected = userTypes.find(t => t.value === userType);
    onLogin({
      userType,
      email: `${userType}@safeyatra.gov.in`,
      name: `${(selected?.label || userType).split('(')[0].trim()} User`,
      permissions: getUserPermissions(userType)
    });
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
      <div className="auth-card auth-landscape">
        <div className="auth-header">
          <div className="auth-logo">
            <img src={logo} alt="SafeYatra Team Logo" className="team-logo" />
            <h1 className="team-name">SafeYatra</h1>
            <h2 className="portal-title">Cybercrime Intelligence Portal</h2>
            <p className="portal-subtitle">Select your organization to continue</p>
          </div>
        </div>

        <div className="auth-body">
          <label className="selector-label">Select Organization Type</label>
          <div className="user-type-selector landscape">
            {userTypes.map(type => (
              <button
                type="button"
                key={type.value}
                className="user-type-option"
                onClick={() => handleInstantLogin(type.value)}
              >
                <span className="user-type-icon">{type.icon}</span>
                <div className="user-type-content">
                  <span className="user-type-label">{type.label}</span>
                  <span className="user-type-description">{type.description}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="hint-text">Tip: Click a card to enter instantly. No password needed for demo.</div>
        </div>

        <div className="auth-footer">
          <p>🔒 SafeYatra | Secure Government Portal | Authorized Access Only</p>
          <p>For technical support, contact: support@safeyatra.gov.in</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
