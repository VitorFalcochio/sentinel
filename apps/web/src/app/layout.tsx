import type { Metadata } from 'next';
import './globals.css';
import { ImportsProvider } from '@/lib/context';
import { AuthProvider } from '@/lib/auth-context';

export const metadata: Metadata = {
  title: 'Sentinel - Defesa Financeira para Empresas',
  description: 'Encontre perdas. Bloqueie riscos. Proteja sua empresa.',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-text-primary antialiased">
        <AuthProvider>
          <ImportsProvider>{children}</ImportsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
