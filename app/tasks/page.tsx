'use client';

import { useState } from 'react';
import { useStore, TaskStatus } from '@/store/useStore';
import { Plus } from 'lucide-react';
import { KanbanBoard } from '@/components/KanbanBoard';

export default function TasksPage() {
  const { clients, addTask } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    clientId: '',
    status: 'Yet to Start' as TaskStatus,
    priority: 'Medium' as 'Low' | 'Medium' | 'High',
  });

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.clientId) return;
    addTask(newTask);
    setNewTask({ title: '', clientId: '', status: 'Yet to Start', priority: 'Medium' });
    setIsModalOpen(false);
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end flex-shrink-0">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-white/90">Tasks</h1>
          <p className="text-gray-400">Manage your project tasks with a Kanban workflow.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl font-medium shadow-xl shadow-primary/20 flex items-center space-x-2 transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Add Task</span>
        </button>
      </div>

      <div className="flex-1 overflow-hidden">
        <KanbanBoard />
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="glass-card max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-6 text-white/90">Create New Task</h2>
            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                  placeholder="E.g., Design Homepage"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Select Client *</label>
                <select
                  required
                  value={newTask.clientId}
                  onChange={(e) => setNewTask({ ...newTask, clientId: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all appearance-none"
                >
                  <option value="" disabled className="bg-gray-900">Choose a client</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id} className="bg-gray-900">{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Priority</label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all appearance-none"
                >
                  <option value="Low" className="bg-gray-900 text-white">Low</option>
                  <option value="Medium" className="bg-gray-900 text-white">Medium</option>
                  <option value="High" className="bg-gray-900 text-white">High</option>
                </select>
              </div>
              <div className="flex justify-end space-x-3 mt-8">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium shadow-lg shadow-primary/20 transition-all active:scale-95"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
