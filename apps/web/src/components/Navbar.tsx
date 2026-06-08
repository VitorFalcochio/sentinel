'use client';

import Link from 'next/link';
import { SentinelLogo } from './SentinelLogo';
import { Button } from './Button';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <SentinelLogo size="md" />
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/login" className="text-text-secondary hover:text-text-primary transition">
              Entrar
            </Link>
            <Link href="/cadastro">
              <Button variant="primary">Começar Análise</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
