'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, BarChart2, Settings, Link as LinkIcon, LogOut } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '@/context/AuthContext';

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart2 },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
    { name: 'Logout', href: '#', icon: LogOut, action: logout },
  ];

  return (
    <div className="flex flex-col w-64 border-r border-theme-bubble2 bg-theme-background h-screen fixed left-0 top-0 transition-colors duration-300">
      <div className="flex h-16 items-center px-6 border-b border-theme-bubble2">
         <Link className="flex items-center gap-2 font-bold text-2xl text-theme-primary" href="/">
          <LinkIcon className="h-6 w-6" />
          <span>dev.ly</span>
        </Link>
      </div>
      <div className="flex flex-col gap-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          if (item.name === 'Logout') {
            return (
              <button
                key={item.name}
                onClick={item.action}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors text-theme-secondary hover:bg-theme-bubble1 hover:text-theme-foreground text-left"
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </button>
            );
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-theme-bubble1 text-theme-primary'
                  : 'text-theme-secondary hover:bg-theme-bubble1 hover:text-theme-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </div>
      <div className="mt-auto p-4 border-t border-theme-bubble2">
        <div className="flex items-center gap-3 px-3 py-2">
            <div className="h-8 w-8 rounded-full bg-theme-bubble1 flex items-center justify-center text-theme-primary font-bold">
                {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-medium text-theme-foreground">{user?.username}</span>
                <span className="text-xs text-theme-secondary truncate max-w-[120px]">{user?.email}</span>
            </div>
        </div>
      </div>
    </div>
  );
}
