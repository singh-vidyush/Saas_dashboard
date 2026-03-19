'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, CheckSquare, CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Clients', href: '/clients', icon: Users },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Payments', href: '/payments', icon: CreditCard },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-full glass border-r flex flex-col p-4 flex-shrink-0 relative">
      <div className="flex items-center space-x-3 px-2 py-4 mb-6">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white shadow-lg">
          F
        </div>
        <span className="text-xl font-bold tracking-tight text-white">FreelanceHub</span>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group overflow-hidden"
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-primary/20 bg-opacity-20 border border-primary/30 rounded-xl"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className={cn(
                "w-5 h-5 relative z-10 transition-colors",
                isActive ? "text-primary" : "text-gray-400 group-hover:text-gray-200"
              )} />
              <span className={cn(
                "relative z-10 transition-colors",
                isActive ? "text-white" : "text-gray-400 group-hover:text-gray-200"
              )}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 p-4 rounded-xl glass-card bg-primary/10 border-primary/20">
        <p className="text-xs text-primary font-medium mb-1">Pro Plan Active</p>
        <p className="text-[10px] text-gray-400">Demo SaaS Workspace</p>
      </div>
    </aside>
  );
}
