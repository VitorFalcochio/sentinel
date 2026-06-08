'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  AlertCircle,
  Upload,
  FileText,
  Zap,
  Settings,
  LogOut,
  Lock,
  Shield,
} from 'lucide-react';
import { SentinelLogo } from './SentinelLogo';

const menuItems = [
  {
    label: 'Visão Geral',
    href: '/app',
    icon: BarChart3,
  },
  {
    label: 'Alertas',
    href: '/app/anomalias',
    icon: AlertCircle,
  },
  {
    label: 'Recover',
    href: '/app/recover',
    icon: Upload,
    badge: 'atual',
  },
  {
    label: 'Importações',
    href: '/app/importacoes',
    icon: FileText,
  },
  {
    label: 'Relatórios',
    href: '/app/relatorios',
    icon: BarChart3,
  },
];

const futureItems = [
  {
    label: 'Pay',
    icon: Zap,
    disabled: true,
    status: 'em breve',
  },
  {
    label: 'Shield',
    icon: Shield,
    disabled: true,
    status: 'em breve',
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-surface border-r border-border min-h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-border">
        <Link href="/app" className="flex items-center gap-2 hover:opacity-80 transition">
          <SentinelLogo size="sm" />
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto">
        <div className="px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-surface-elevated text-primary border-l-2 border-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
                }`}
              >
                <Icon size={18} />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="pt-4 mt-4 border-t border-border">
            <div className="px-4 py-2 text-xs font-semibold text-text-secondary uppercase">
              Módulos Futuros
            </div>
            {futureItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-text-secondary opacity-50 cursor-not-allowed"
                >
                  <Icon size={18} />
                  <span className="flex-1">{item.label}</span>
                  <span className="text-xs text-text-secondary">{item.status}</span>
                </div>
              );
            })}
          </div>

          <div className="pt-4 mt-4 border-t border-border">
            <Link
              href="/app/configuracoes"
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                pathname === '/app/configuracoes'
                  ? 'bg-surface-elevated text-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated'
              }`}
            >
              <Settings size={18} />
              <span>Configurações</span>
            </Link>

            <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-text-secondary hover:text-critical hover:bg-surface-elevated transition-colors">
              <LogOut size={18} />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-border text-xs text-text-secondary">
        <p>© 2024 Sentinel</p>
        <p>v0.1.0</p>
      </div>
    </aside>
  );
}
