import { create } from 'zustand';

export type Client = {
  id: string;
  name: string;
  email: string;
  company: string;
};

export type TaskStatus = 'Yet to Start' | 'Working' | 'Payment Pending' | 'Completed';

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  clientId: string;
  priority: 'Low' | 'Medium' | 'High';
};

export type PaymentStatus = 'Pending' | 'Completed';

export type Payment = {
  id: string;
  amount: number;
  status: PaymentStatus;
  clientId: string;
  date: string;
  description: string;
};

type StoreState = {
  clients: Client[];
  tasks: Task[];
  payments: Payment[];
  
  // Actions
  addClient: (client: Omit<Client, 'id'>) => void;
  deleteClient: (id: string) => void;
  
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  deleteTask: (id: string) => void;
  
  addPayment: (payment: Omit<Payment, 'id'>) => void;
  markPaymentStatus: (id: string, status: PaymentStatus) => void;
  deletePayment: (id: string) => void;
};

const INITIAL_CLIENTS: Client[] = [
  { id: '1', name: 'Alice Smith', email: 'alice@example.com', company: 'Acme Corp' },
  { id: '2', name: 'Bob Johnson', email: 'bob@example.com', company: 'Global Tech' },
];

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Design Homepage', status: 'Working', clientId: '1', priority: 'High' },
  { id: '2', title: 'Setup Database', status: 'Yet to Start', clientId: '2', priority: 'Medium' },
  { id: '3', title: 'Fix Auth Bugs', status: 'Completed', clientId: '1', priority: 'High' },
];

const INITIAL_PAYMENTS: Payment[] = [
  { id: '1', amount: 1200, status: 'Pending', clientId: '1', date: '2026-03-20', description: 'Homepage Design Phase 1' },
  { id: '2', amount: 800, status: 'Completed', clientId: '2', date: '2026-03-10', description: 'Monthly Retainer' },
];

export const useStore = create<StoreState>((set) => ({
  clients: INITIAL_CLIENTS,
  tasks: INITIAL_TASKS,
  payments: INITIAL_PAYMENTS,

  addClient: (client) => set((state) => ({ clients: [...state.clients, { ...client, id: Math.random().toString(36).substr(2, 9) }] })),
  deleteClient: (id) => set((state) => ({ clients: state.clients.filter((c) => c.id !== id) })),

  addTask: (task) => set((state) => ({ tasks: [...state.tasks, { ...task, id: Math.random().toString(36).substr(2, 9) }] })),
  updateTaskStatus: (id, status) => set((state) => ({
    tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t))
  })),
  deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),

  addPayment: (payment) => set((state) => ({ payments: [...state.payments, { ...payment, id: Math.random().toString(36).substr(2, 9) }] })),
  markPaymentStatus: (id, status) => set((state) => ({
    payments: state.payments.map((p) => (p.id === id ? { ...p, status } : p))
  })),
  deletePayment: (id) => set((state) => ({ payments: state.payments.filter((p) => p.id !== id) })),
}));
