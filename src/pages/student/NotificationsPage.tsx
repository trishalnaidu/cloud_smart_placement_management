import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockNotifications } from '../../data/mockData';
import { CheckCircle2, Info, AlertTriangle, XCircle, BellCheck } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  success: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
  info: <Info className="w-5 h-5 text-blue-500" />,
  warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
  error: <XCircle className="w-5 h-5 text-red-500" />,
};

const bgMap: Record<string, string> = {
  success: 'border-l-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30 border-gray-100 dark:border-slate-800',
  info: 'border-l-blue-500 bg-blue-50/60 dark:bg-blue-950/30 border-gray-100 dark:border-slate-800',
  warning: 'border-l-amber-500 bg-amber-50/60 dark:bg-amber-950/30 border-gray-100 dark:border-slate-800',
  error: 'border-l-red-500 bg-red-50/60 dark:bg-red-950/30 border-gray-100 dark:border-slate-800',
};

const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = React.useState(mockNotifications);

  const markAllRead = () => setNotifications(n => n.map(x => ({ ...x, read: true })));
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">Placement Notifications</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">{unreadCount} unread system and recruiter alerts</p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <BellCheck className="w-4 h-4" />
              Mark all as read
            </button>
          )}
        </div>

        <div className="space-y-3">
          {notifications.map(n => (
            <div
              key={n.id}
              onClick={() => setNotifications(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}
              className={`flex gap-4 p-4 rounded-xl border border-l-4 cursor-pointer transition-all hover:shadow-xs ${bgMap[n.type]} ${!n.read ? 'shadow-xs' : 'opacity-80'}`}
            >
              <div className="flex-shrink-0 mt-0.5">{iconMap[n.type]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm font-semibold ${!n.read ? 'text-gray-900 dark:text-slate-100 font-bold' : 'text-gray-700 dark:text-slate-300'}`}>
                    {n.title}
                  </p>
                  {!n.read && (
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0 mt-1 shadow-xs" title="Unread" />
                  )}
                </div>
                <p className="text-xs text-gray-600 dark:text-slate-300 mt-1 leading-relaxed">{n.message}</p>
                <p className="text-[11px] text-gray-400 dark:text-slate-500 mt-2">{n.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default NotificationsPage;
