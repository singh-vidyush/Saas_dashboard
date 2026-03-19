'use client';

import { useStore } from '@/store/useStore';
import { Users, CheckSquare, IndianRupee, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { clients, tasks, payments } = useStore();

  const totalClients = clients.length;
  const activeTasks = tasks.filter((t) => t.status !== 'Completed').length;
  
  const totalPayments = payments
    .filter((p) => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingPayments = payments
    .filter((p) => p.status === 'Pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const stats = [
    { label: 'Total Clients', value: totalClients, icon: Users, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Active Tasks', value: activeTasks, icon: CheckSquare, color: 'text-warning', bg: 'bg-warning/10' },
    { label: 'Total Earned', value: `₹${totalPayments}`, icon: IndianRupee, color: 'text-success', bg: 'bg-success/10' },
    { label: 'Pending Payouts', value: `₹${pendingPayments}`, icon: Clock, color: 'text-danger', bg: 'bg-danger/10' },
  ];

  // Prepare data for the chart: tasks per status
  const taskStatusCounts = tasks.reduce((acc, t) => {
    acc[t.status] = (acc[t.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = [
    { name: 'Yet to Start', count: taskStatusCounts['Yet to Start'] || 0, color: '#F59E0B' },
    { name: 'Working', count: taskStatusCounts['Working'] || 0, color: '#6366F1' },
    { name: 'Payment Pending', count: taskStatusCounts['Payment Pending'] || 0, color: '#EF4444' },
    { name: 'Completed', count: taskStatusCounts['Completed'] || 0, color: '#22C55E' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-white/90">Dashboard Overview</h1>
        <p className="text-gray-400">Here's an overview of your active projects and earnings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 flex flex-col items-start transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 cursor-default"
          >
            <div className={`p-4 rounded-2xl mb-4 ${stat.bg} shadow-inner`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <h3 className="text-gray-400 text-sm font-medium mb-1">{stat.label}</h3>
            <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-card p-6 lg:col-span-2 flex flex-col">
          <h3 className="text-xl font-bold mb-6 text-white/90">Task Progress</h3>
          <div className="h-[300px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#0B0F19', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} 
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col h-full">
          <h3 className="text-xl font-bold mb-6 text-white/90">Recent Payments</h3>
          <div className="space-y-4 overflow-y-auto no-scrollbar flex-1 pr-2">
            {payments.slice(-5).reverse().map((p) => {
              const client = clients.find((c) => c.id === p.clientId);
              return (
                <div key={p.id} className="flex justify-between items-center bg-white/[0.02] p-4 rounded-2xl border border-white/5 hover:bg-white/[0.04] transition-colors shadow-sm">
                  <div>
                    <h4 className="text-sm font-semibold text-white/90">{p.description}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{client ? client.name : 'Unknown Client'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold tracking-tight text-white/90 mb-1">₹{p.amount}</p>
                    <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full ${
                      p.status === 'Completed' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                </div>
              );
            })}
            {payments.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-8">No payments recorded yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
