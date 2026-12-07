import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple' | 'orange';
  className?: string;
}

const variantClasses: Record<string, string> = {
  default: 'bg-gray-100 text-gray-700 dark:bg-slate-800 dark:text-slate-300',
  success: 'bg-green-100 text-green-700 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border dark:border-emerald-800/40',
  warning: 'bg-yellow-100 text-yellow-800 dark:bg-amber-950/70 dark:text-amber-300 dark:border dark:border-amber-800/40',
  danger: 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300 dark:border dark:border-red-800/40',
  info: 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 dark:border dark:border-blue-800/40',
  purple: 'bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300 dark:border dark:border-purple-800/40',
  orange: 'bg-orange-100 text-orange-700 dark:bg-orange-950/70 dark:text-orange-300 dark:border dark:border-orange-800/40',
};

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', className }) => {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors',
      variantClasses[variant],
      className
    )}>
      {children}
    </span>
  );
};

export const statusBadge = (status: string) => {
  const map: Record<string, { variant: BadgeProps['variant']; label: string }> = {
    active: { variant: 'success', label: 'Active' },
    inactive: { variant: 'default', label: 'Inactive' },
    pending: { variant: 'warning', label: 'Pending' },
    placed: { variant: 'info', label: 'Placed' },
    applied: { variant: 'info', label: 'Applied' },
    shortlisted: { variant: 'purple', label: 'Shortlisted' },
    interviewed: { variant: 'orange', label: 'Interviewed' },
    selected: { variant: 'success', label: 'Selected' },
    rejected: { variant: 'danger', label: 'Rejected' },
    closed: { variant: 'default', label: 'Closed' },
    draft: { variant: 'warning', label: 'Draft' },
    upcoming: { variant: 'info', label: 'Upcoming' },
    ongoing: { variant: 'success', label: 'Ongoing' },
    completed: { variant: 'default', label: 'Completed' },
    verified: { variant: 'success', label: 'Verified' },
    unverified: { variant: 'warning', label: 'Unverified' },
  };
  const cfg = map[status] || { variant: 'default' as const, label: status };
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>;
};
