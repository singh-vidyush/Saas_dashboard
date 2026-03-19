'use client';

import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function WarningBanner() {
  return (
    <div className={cn(
      "w-full bg-warning/20 border-b border-warning/50 text-warning px-4 py-2",
      "flex items-center justify-center space-x-2 text-sm font-medium z-50 relative"
    )}>
      <AlertTriangle className="w-4 h-4" />
      <span>⚠️ This is a demo workspace. Data will reset on refresh.</span>
    </div>
  );
}
