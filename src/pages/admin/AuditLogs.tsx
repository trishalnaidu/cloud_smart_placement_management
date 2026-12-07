import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockAuditLogs } from '../../data/mockData';
import { DataTable } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Download, AlertCircle, CheckCircle2, Shield } from 'lucide-react';

const AuditLogs: React.FC = () => {
  const [logs] = useState(mockAuditLogs);

  const handleExportLogs = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(logs, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `cspm_audit_logs_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const columns = [
    { key: 'timestamp', title: 'Timestamp', sortable: true, render: (val: unknown) => (
      <span className="text-xs font-mono text-gray-700 dark:text-slate-300">{String(val)}</span>
    )},
    { key: 'user', title: 'User', render: (_: unknown, row: typeof mockAuditLogs[0]) => (
      <div>
        <p className="text-sm font-medium text-gray-900 dark:text-slate-100">{row.user}</p>
        <p className="text-xs text-gray-500 dark:text-slate-400">{row.role}</p>
      </div>
    )},
    { key: 'action', title: 'Action', render: (val: unknown) => (
      <span className="text-xs font-mono bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-slate-200 px-2 py-0.5 rounded border border-gray-200 dark:border-slate-700">{String(val)}</span>
    )},
    { key: 'resource', title: 'Resource', render: (val: unknown) => (
      <span className="text-xs text-gray-700 dark:text-slate-300 max-w-[180px] truncate block">{String(val)}</span>
    )},
    { key: 'ip', title: 'IP Address', render: (val: unknown) => (
      <span className="text-xs font-mono text-gray-600 dark:text-slate-400">{String(val)}</span>
    )},
    { key: 'status', title: 'Result', render: (val: unknown) => (
      val === 'success' ? (
        <span className="text-xs text-green-700 dark:text-emerald-400 bg-green-100 dark:bg-emerald-950/60 border border-green-200 dark:border-emerald-800/50 px-2 py-0.5 rounded-full font-medium flex items-center gap-1 w-fit">
          <CheckCircle2 className="w-3 h-3" /> Success
        </span>
      ) : (
        <span className="text-xs text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-950/60 border border-red-200 dark:border-red-800/50 px-2 py-0.5 rounded-full font-medium flex items-center gap-1 w-fit">
          <AlertCircle className="w-3 h-3" /> Failed
        </span>
      )
    )},
  ];

  const failedAttempts = logs.filter(l => l.status === 'failure');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Audit Logs</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Complete activity trail for security and compliance</p>
          </div>
          <Button variant="secondary" icon={<Download className="w-4 h-4" />} onClick={handleExportLogs}>
            Export Logs
          </Button>
        </div>

        {failedAttempts.length > 0 && (
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/40 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-red-600 dark:text-red-400" />
              <span className="font-semibold text-red-800 dark:text-red-300">Security Alert</span>
            </div>
            <div className="space-y-1">
              {failedAttempts.map(log => (
                <p key={log.id} className="text-sm text-red-700 dark:text-red-300">
                  Failed login attempt from <span className="font-mono font-medium">{log.ip}</span> at {log.timestamp} — {log.action}
                </p>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Events', value: logs.length, color: 'text-gray-900 dark:text-slate-100' },
            { label: 'Successful', value: logs.filter(l => l.status === 'success').length, color: 'text-green-600 dark:text-emerald-400' },
            { label: 'Failed', value: logs.filter(l => l.status === 'failure').length, color: 'text-red-600 dark:text-red-400' },
            { label: 'Unique Users', value: new Set(logs.map(l => l.user)).size, color: 'text-blue-600 dark:text-blue-400' },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-4 text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <DataTable
          columns={columns as any}
          data={logs}
          searchable
          searchPlaceholder="Search logs by user, action, IP..."
          pageSize={10}
        />
      </div>
    </DashboardLayout>
  );
};

export default AuditLogs;
