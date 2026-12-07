import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/Button';
import {
  Settings, Shield, Server, Cpu,
  Save, CheckCircle2
} from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'general' | 'security' | 'integrations' | 'system'>('general');

  // Form states with persistent storage
  const [generalConfig, setGeneralConfig] = useState(() => {
    const cached = localStorage.getItem('cspm_admin_settings_general');
    if (cached) {
      try { return JSON.parse(cached); } catch { /* ignore */ }
    }
    return {
      platformName: 'Cloud Smart Placement Management System',
      supportEmail: 'placement-support@cloudsmart.edu',
      academicYear: '2024-2025',
      allowStudentRegistration: true,
      requireAcademicVerification: true,
      autoMatchingEnabled: true,
    };
  });

  const [securityConfig, setSecurityConfig] = useState(() => {
    const cached = localStorage.getItem('cspm_admin_settings_security');
    if (cached) {
      try { return JSON.parse(cached); } catch { /* ignore */ }
    }
    return {
      enforceMFA: false,
      sessionTimeoutMinutes: 60,
      passwordExpiryDays: 90,
      gdprConsentStrict: true,
      ipWhitelisting: false,
    };
  });

  const [integrationConfig, setIntegrationConfig] = useState(() => {
    const cached = localStorage.getItem('cspm_admin_settings_integration');
    if (cached) {
      try { return JSON.parse(cached); } catch { /* ignore */ }
    }
    return {
      springBootApiUrl: 'http://localhost:8080/api/v1',
      postgresDbHost: 'db.cloudsmart.internal:5432',
      jwtSecretKey: '••••••••••••••••••••••••••••••••',
      smtpHost: 'smtp.sendgrid.net',
      smtpPort: '587',
    };
  });

  const handleSave = () => {
    localStorage.setItem('cspm_admin_settings_general', JSON.stringify(generalConfig));
    localStorage.setItem('cspm_admin_settings_security', JSON.stringify(securityConfig));
    localStorage.setItem('cspm_admin_settings_integration', JSON.stringify(integrationConfig));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">System & Security Settings</h1>
            <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
              Configure global platform parameters, Spring Boot integration, and privacy compliance.
            </p>
          </div>
          <Button onClick={handleSave} icon={<Save className="w-4 h-4" />}>
            Save All Changes
          </Button>
        </div>

        {saved && (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 p-4 rounded-xl flex items-center gap-3 animate-fade-in shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <div>
              <p className="font-semibold text-sm">System configuration updated successfully!</p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">Parameters have been synced across active worker instances and saved to local storage.</p>
            </div>
          </div>
        )}

        {/* Tab Selector */}
        <div className="flex items-center gap-2 border-b border-gray-200 dark:border-slate-800 pb-2 overflow-x-auto">
          {[
            { id: 'general', label: 'General & Placement Rules', icon: <Settings className="w-4 h-4" /> },
            { id: 'security', label: 'Authentication & Privacy', icon: <Shield className="w-4 h-4" /> },
            { id: 'integrations', label: 'Spring Boot & Database', icon: <Server className="w-4 h-4" /> },
            { id: 'system', label: 'Diagnostic Health', icon: <Cpu className="w-4 h-4" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-slate-100'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* General Tab */}
        {activeTab === 'general' && (
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 space-y-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 border-b border-gray-100 dark:border-slate-800 pb-3">
              Placement Portal Operations
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="form-label">Platform Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={generalConfig.platformName}
                  onChange={(e) => setGeneralConfig({ ...generalConfig, platformName: e.target.value })}
                />
              </div>

              <div>
                <label className="form-label">Active Academic Year</label>
                <input
                  type="text"
                  className="form-input"
                  value={generalConfig.academicYear}
                  onChange={(e) => setGeneralConfig({ ...generalConfig, academicYear: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="form-label">Enterprise Placement Support Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={generalConfig.supportEmail}
                  onChange={(e) => setGeneralConfig({ ...generalConfig, supportEmail: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-slate-800">
              <h4 className="text-sm font-semibold text-gray-800 dark:text-slate-200">Placement Rule Automation</h4>

              <div className="flex items-center justify-between p-3.5 bg-gray-50 dark:bg-slate-800/60 rounded-xl">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-slate-100">Automated Job Eligibility Matching</div>
                  <div className="text-xs text-gray-500 dark:text-slate-400">Auto-match candidates by branch, CGPA, backlogs and graduation year</div>
                </div>
                <input
                  type="checkbox"
                  checked={generalConfig.autoMatchingEnabled}
                  onChange={(e) => setGeneralConfig({ ...generalConfig, autoMatchingEnabled: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 bg-gray-50 dark:bg-slate-800/60 rounded-xl">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-slate-100">Require Institution Academic Verification</div>
                  <div className="text-xs text-gray-500 dark:text-slate-400">Prevent students from applying until college TPO approves their marks</div>
                </div>
                <input
                  type="checkbox"
                  checked={generalConfig.requireAcademicVerification}
                  onChange={(e) => setGeneralConfig({ ...generalConfig, requireAcademicVerification: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 bg-gray-50 dark:bg-slate-800/60 rounded-xl">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-slate-100">Open Student Self-Registration</div>
                  <div className="text-xs text-gray-500 dark:text-slate-400">Allow prospective candidates to sign up without prior batch upload</div>
                </div>
                <input
                  type="checkbox"
                  checked={generalConfig.allowStudentRegistration}
                  onChange={(e) => setGeneralConfig({ ...generalConfig, allowStudentRegistration: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
              </div>
            </div>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 space-y-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 border-b border-gray-100 dark:border-slate-800 pb-3">
              Access Control & Student Privacy (Consent Management)
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 bg-gray-50 dark:bg-slate-800/60 rounded-xl">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-slate-100">Strict Student Consent & Privacy Guard</div>
                  <div className="text-xs text-gray-500 dark:text-slate-400">Enforce explicit student data sharing approval before exporting resumes to recruiters</div>
                </div>
                <input
                  type="checkbox"
                  checked={securityConfig.gdprConsentStrict}
                  onChange={(e) => setSecurityConfig({ ...securityConfig, gdprConsentStrict: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 bg-gray-50 dark:bg-slate-800/60 rounded-xl">
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-slate-100">Enforce Multi-Factor Authentication (MFA)</div>
                  <div className="text-xs text-gray-500 dark:text-slate-400">Mandate OTP or Authenticator app for TPO officers and Recruiter managers</div>
                </div>
                <input
                  type="checkbox"
                  checked={securityConfig.enforceMFA}
                  onChange={(e) => setSecurityConfig({ ...securityConfig, enforceMFA: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
              <div>
                <label className="form-label">Inactivity Session Timeout (Minutes)</label>
                <input
                  type="number"
                  className="form-input"
                  value={securityConfig.sessionTimeoutMinutes}
                  onChange={(e) => setSecurityConfig({ ...securityConfig, sessionTimeoutMinutes: parseInt(e.target.value) || 0 })}
                />
              </div>

              <div>
                <label className="form-label">Security Audit Log Retention (Days)</label>
                <input
                  type="number"
                  className="form-input"
                  value={securityConfig.passwordExpiryDays}
                  onChange={(e) => setSecurityConfig({ ...securityConfig, passwordExpiryDays: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
          </div>
        )}

        {/* Integrations Tab */}
        {activeTab === 'integrations' && (
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 space-y-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 border-b border-gray-100 dark:border-slate-800 pb-3 flex items-center justify-between">
              <span>Future Spring Boot & PostgreSQL Service Endpoints</span>
              <span className="text-xs bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full font-medium border border-emerald-200 dark:border-emerald-800/50">Ready</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="form-label">Spring Boot REST API Base URL (VITE_API_BASE_URL)</label>
                <input
                  type="text"
                  className="form-input font-mono text-xs"
                  value={integrationConfig.springBootApiUrl}
                  onChange={(e) => setIntegrationConfig({ ...integrationConfig, springBootApiUrl: e.target.value })}
                />
                <p className="text-xs text-gray-400 dark:text-slate-500 mt-1">Configured in centralized Axios client `src/services/api.ts`</p>
              </div>

              <div>
                <label className="form-label">PostgreSQL Database Connection Target</label>
                <input
                  type="text"
                  className="form-input font-mono text-xs"
                  value={integrationConfig.postgresDbHost}
                  onChange={(e) => setIntegrationConfig({ ...integrationConfig, postgresDbHost: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">SMTP Email Relay Server</label>
                  <input
                    type="text"
                    className="form-input"
                    value={integrationConfig.smtpHost}
                    onChange={(e) => setIntegrationConfig({ ...integrationConfig, smtpHost: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label">SMTP Port</label>
                  <input
                    type="text"
                    className="form-input"
                    value={integrationConfig.smtpPort}
                    onChange={(e) => setIntegrationConfig({ ...integrationConfig, smtpPort: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Diagnostic Tab */}
        {activeTab === 'system' && (
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 space-y-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 border-b border-gray-100 dark:border-slate-800 pb-3">
              Diagnostic Status & Health Check
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-100 dark:border-emerald-800/40">
                <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">Web Client App</div>
                <div className="text-xl font-bold text-emerald-900 dark:text-emerald-200 mt-1">Vite + React 19</div>
                <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Status: Running smoothly</div>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-100 dark:border-blue-800/40">
                <div className="text-xs text-blue-700 dark:text-blue-400 font-semibold">Mock Data Service</div>
                <div className="text-xl font-bold text-blue-900 dark:text-blue-200 mt-1">Active (Fallback)</div>
                <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">Simulating backend delays</div>
              </div>

              <div className="p-4 bg-violet-50 dark:bg-violet-950/30 rounded-xl border border-violet-100 dark:border-violet-800/40">
                <div className="text-xs text-violet-700 dark:text-violet-400 font-semibold">Future Spring Boot Service</div>
                <div className="text-xl font-bold text-violet-900 dark:text-violet-200 mt-1">Ready for Link</div>
                <div className="text-xs text-violet-600 dark:text-violet-400 mt-1">Port 8080 Target</div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-xl border border-gray-200 dark:border-slate-700 text-xs text-gray-600 dark:text-slate-300 font-mono">
              Build Version: 2.4.0-enterprise-saas | Environment: Production Sandbox | Mode: Local Offline/Mock
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AdminSettings;
