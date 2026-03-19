'use client';

import { useDroppable } from '@dnd-kit/core';
import { Task } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

type KanbanColumnProps = {
  id: string;
  title: string;
  tasks: Task[];
  children: ReactNode;
};

export function KanbanColumn({ id, title, tasks, children }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  // Dynamic header styles
  const headerColors: Record<string, string> = {
    'Yet to Start': 'text-gray-400 bg-white/[0.03]',
    'Working': 'text-primary bg-primary/10',
    'Payment Pending': 'text-warning bg-warning/10',
    'Completed': 'text-success bg-success/10',
  };

  const headerColor = headerColors[title] || 'text-white bg-white/10';

  return (
    <div 
      ref={setNodeRef}
      className={cn(
        "flex flex-col flex-shrink-0 w-80 glass-card p-4 transition-colors h-full",
        isOver && "bg-white/[0.08]"
      )}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className={cn("text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg flex-1 mr-3 text-center", headerColor)}>
          {title}
        </h3>
        <span className="text-sm font-semibold text-gray-400 bg-white/5 px-2.5 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar pr-1 -mr-1">
        {children}
      </div>
    </div>
  );
}
