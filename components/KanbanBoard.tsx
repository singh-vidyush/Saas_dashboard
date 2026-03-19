'use client';

import { useStore, TaskStatus, Task } from '@/store/useStore';
import { DndContext, DragOverlay, closestCorners, KeyboardSensor, PointerSensor, useSensor, useSensors, DragStartEvent, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useState } from 'react';
import { KanbanColumn } from './KanbanColumn';
import { KanbanItem } from './KanbanItem';

const COLUMNS: TaskStatus[] = ['Yet to Start', 'Working', 'Payment Pending', 'Completed'];

export function KanbanBoard() {
  const { tasks, updateTaskStatus } = useStore();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find((t) => t.id === active.id);
    if (task) setActiveTask(task);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) {
      setActiveTask(null);
      return;
    }

    const activeId = active.id;
    const overId = over.id;

    const activeTask = tasks.find((t) => t.id === activeId);
    
    // Check if we dropeed over a column
    const isOverColumn = COLUMNS.includes(overId as TaskStatus);

    if (activeTask && isOverColumn) {
      updateTaskStatus(activeId as string, overId as TaskStatus);
    } else if (activeTask) {
      // Over another task
      const overTask = tasks.find((t) => t.id === overId);
      if (overTask && overTask.status !== activeTask.status) {
        updateTaskStatus(activeId as string, overTask.status);
      }
    }

    setActiveTask(null);
  };

  return (
    <DndContext 
      sensors={sensors} 
      collisionDetection={closestCorners} 
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex space-x-6 h-full overflow-x-auto pb-4 no-scrollbar">
        {COLUMNS.map((status) => {
          const columnTasks = tasks.filter((t) => t.status === status);
          return (
            <KanbanColumn key={status} id={status} title={status} tasks={columnTasks}>
              <SortableContext items={columnTasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                <div className="flex flex-col space-y-3 min-h-[150px]">
                  {columnTasks.map((task) => (
                    <KanbanItem key={task.id} task={task} />
                  ))}
                </div>
              </SortableContext>
            </KanbanColumn>
          );
        })}
      </div>
      <DragOverlay>
        {activeTask ? <KanbanItem task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
