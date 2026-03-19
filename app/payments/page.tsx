'use client';

import { useState } from 'react';
import { useStore, PaymentStatus } from '@/store/useStore';
import { Plus, IndianRupee, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function PaymentsPage() {
  const { clients, payments, addPayment, markPaymentStatus, deletePayment } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPayment, setNewPayment] = useState({
    amount: 0,
    clientId: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPayment.clientId || !newPayment.description || newPayment.amount <= 0) return;
    addPayment({ ...newPayment, status: 'Pending' });
    setNewPayment({ amount: 0, clientId: '', description: '', date: new Date().toISOString().split('T')[0] });
    setIsModalOpen(false);
  };

  const totalEarned = payments.filter(p => p.status === 'Completed').reduce((acc, p) => acc + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'Pending').reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-white/90">Payments Tracker</h1>
          <p className="text-gray-400">Manage client invoices and track earnings.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl font-medium shadow-xl shadow-primary/20 flex items-center space-x-2 transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Add Invoice</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 flex flex-col justify-center overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <CheckCircle2 className="w-32 h-32 text-success" />
          </div>
          <p className="text-sm font-medium text-success/80 mb-2 uppercase tracking-wide">Total Earned</p>
          <p className="text-5xl font-black text-white">₹{totalEarned.toLocaleString()}</p>
        </div>
        <div className="glass-card p-6 flex flex-col justify-center overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Clock className="w-32 h-32 text-warning" />
          </div>
          <p className="text-sm font-medium text-warning/80 mb-2 uppercase tracking-wide">Pending Due</p>
          <p className="text-5xl font-black text-white">₹{totalPending.toLocaleString()}</p>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="py-4 px-6 text-sm font-semibold text-gray-400">Description</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-400">Client</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-400">Date</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-400">Amount</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-400">Status</th>
              <th className="py-4 px-6 text-sm font-semibold text-gray-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {payments.map(payment => {
                const client = clients.find(c => c.id === payment.clientId);
                return (
                  <motion.tr
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={payment.id}
                    className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-6 font-medium text-white/90">{payment.description}</td>
                    <td className="py-4 px-6 text-sm text-gray-300">
                      {client ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                            {client.name.charAt(0)}
                          </div>
                          <span>{client.name}</span>
                        </div>
                      ) : 'Unknown Client'}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-400">{payment.date}</td>
                    <td className="py-4 px-6 text-sm font-bold tracking-tight text-white/90">₹{payment.amount}</td>
                    <td className="py-4 px-6">
                      <span className={cn(
                        "text-[10px] uppercase font-bold px-3 py-1.5 rounded-full shadow-sm",
                        payment.status === 'Completed' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                      )}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 flex justify-end space-x-2">
                      {payment.status === 'Pending' && (
                        <button
                          onClick={() => markPaymentStatus(payment.id, 'Completed')}
                          className="p-2 bg-success/10 hover:bg-success/20 text-success rounded-lg transition-colors shadow-sm"
                          title="Mark as Paid"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => deletePayment(payment.id)}
                        className="p-2 bg-danger/10 hover:bg-danger/20 text-danger rounded-lg transition-colors shadow-sm"
                        title="Delete Invoice"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
        
        {payments.length === 0 && (
          <div className="py-16 flex flex-col items-center justify-center text-gray-500">
            <IndianRupee className="w-12 h-12 mb-4 opacity-30" />
            <p className="text-lg">No invoices created yet</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="glass-card max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-6 text-white/90">Add New Invoice</h2>
            <form onSubmit={handleAddPayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Description *</label>
                <input
                  type="text"
                  required
                  value={newPayment.description}
                  onChange={(e) => setNewPayment({ ...newPayment, description: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                  placeholder="E.g., Website Redesign Phase 1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Select Client *</label>
                <select
                  required
                  value={newPayment.clientId}
                  onChange={(e) => setNewPayment({ ...newPayment, clientId: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all appearance-none"
                >
                  <option value="" disabled className="bg-gray-900">Choose a client</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id} className="bg-gray-900">{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-400 mb-1">Amount (₹) *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newPayment.amount || ''}
                    onChange={(e) => setNewPayment({ ...newPayment, amount: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                    placeholder="1000"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-400 mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={newPayment.date}
                    onChange={(e) => setNewPayment({ ...newPayment, date: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all [color-scheme:dark]"
                  />
                </div>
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
                  Save Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
