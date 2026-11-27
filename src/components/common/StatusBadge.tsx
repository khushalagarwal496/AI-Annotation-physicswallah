import React from 'react';
import { ProjectStatus } from '../../types';
import { CheckCircle2, Clock, AlertCircle, FileEdit } from 'lucide-react';

interface StatusBadgeProps {
  status: ProjectStatus;
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, showIcon = true }) => {
  switch (status) {
    case 'completed':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          {showIcon && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
          <span>Ready & Exported</span>
        </span>
      );
    case 'processing':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-brand-purple border border-purple-200 animate-pulse">
          {showIcon && <Clock className="w-3.5 h-3.5 text-brand-purple" />}
          <span>AI Generating</span>
        </span>
      );
    case 'draft':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          {showIcon && <FileEdit className="w-3.5 h-3.5 text-amber-600" />}
          <span>Draft</span>
        </span>
      );
    case 'failed':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
          {showIcon && <AlertCircle className="w-3.5 h-3.5 text-rose-600" />}
          <span>Failed</span>
        </span>
      );
    default:
      return null;
  }
};
