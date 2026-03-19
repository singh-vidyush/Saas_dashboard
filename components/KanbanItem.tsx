'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task, useStore } from '@/store/useStore';
import { GripVertical, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function KanbanItem({ task, isOverlay = false }: { task: Task, isOverlay?: boolean }) {
  const { clients, deleteTask } = useStore();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { type: 'Task', task } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const client = clients.find((c) => c.id === task.clientId);

  const priorityColors = {
    Low: 'text-gray-400 bg-gray-500/10',
    Medium: 'text-primary bg-primary/10',
    High: 'text-danger bg-danger/10',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group bg-white/[0.04] border border-white/[0.05] rounded-xl p-4 cursor-grab hover:bg-white/[0.06] transition-all relative overflow-hidden shadow-sm",
        isDragging && "opacity-50",
        isOverlay && "opacity-100 scale-105 shadow-2xl z-50 ring-2 ring-primary bg-[#1f283d]",
      )}
      {...attributes}
      {...listeners}
    >
      <div className="flex items-start justify-between">
        <div className="flex gap-2 items-center">
          <GripVertical className="w-4 h-4 text-gray-500 cursor-grab opacity-50 hover:opacity-100 transition-opacity flex-shrink-0" />
          <h4 className="font-bold text-white/90 text-sm">{task.title}</h4>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            deleteTask(task.id);
          }}
          className="opacity-0 group-hover:opacity-100 p-1 bg-danger/10 hover:bg-danger/20 text-danger rounded transition-opacity"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {client && (
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary border border-primary/30" title={client.name}>
              {client.name.charAt(0)}
            </div>
          )}
          <span className="text-xs text-gray-400 truncate max-w-[120px]">
            {client?.name || 'No Client'}
          </span>
        </div>
        
        <span className={cn("text-[9px] uppercase font-bold px-2 py-0.5 rounded shadow-sm", priorityColors[task.priority])}>
          {task.priority}
        </span>
      </div>
    </div>
  );
}
