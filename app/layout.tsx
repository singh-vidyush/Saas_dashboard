import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../app/globals.css';
import { Sidebar } from '@/components/Sidebar';
import { WarningBanner } from '@/components/WarningBanner';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'FreelanceHub | SaaS Dashboard Demo',
  description: 'A modern SaaS-style dashboard for freelance client management',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(inter.variable, "antialiased h-screen flex flex-col overflow-hidden")}>
        <WarningBanner />
        <div className="flex-1 flex overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto no-scrollbar relative p-8">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent -z-10" />
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
