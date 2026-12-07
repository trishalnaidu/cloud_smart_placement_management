import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, onClick, hover = false }) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm text-gray-900 dark:text-slate-100 transition-colors',
        hover && 'hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
};

interface CardHeaderProps {
  children?: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({ children, className, action, title, subtitle }) => {
  if (title || subtitle) {
    return (
      <div className={cn('px-6 py-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between', className)}>
        <div>
          {title && <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100">{title}</h3>}
          {subtitle && <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
    );
  }
  return (
    <div className={cn('px-6 py-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between', className)}>
      {children}
      {action && <div>{action}</div>}
    </div>
  );
};

export const CardBody: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  return <div className={cn('p-6', className)}>{children}</div>;
};

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'increase' | 'decrease' | 'neutral';
  icon: React.ReactNode;
  iconBg?: string;
  description?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, change, changeType = 'neutral', icon, iconBg = 'bg-blue-50 dark:bg-blue-950/60', description }) => {
  const changeColor = changeType === 'increase' ? 'text-green-600 dark:text-green-400' : changeType === 'decrease' ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400';
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 flex items-start gap-4 hover:shadow-md transition-all duration-200">
      <div className={cn('p-3 rounded-xl flex-shrink-0', iconBg)}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-500 dark:text-slate-400 font-medium truncate">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-slate-100 mt-1">{value}</p>
        {change && (
          <p className={cn('text-xs mt-1 font-medium', changeColor)}>{change}</p>
        )}
        {description && <p className="text-xs text-gray-400 dark:text-slate-500 mt-1">{description}</p>}
      </div>
    </div>
  );
};
