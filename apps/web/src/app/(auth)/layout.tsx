import { SentinelLogo } from '@/components/SentinelLogo';
import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-surface to-background border-r border-border p-12">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <SentinelLogo size="lg" />
        </Link>

        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">Veja o risco antes do prejuízo.</h2>
            <p className="text-text-secondary text-lg">
              Sentinel ajuda empresas a descobrir perdas financeiras, proteger recursos e recuperar valores com segurança e inteligência.
            </p>
          </div>

          <div className="space-y-4 pt-8 border-t border-border">
            {[
              'Detecção de pagamentos duplicados',
              'Análise de cobranças recorrentes',
              'Identificação de aumentos anormais',
              'Relatórios executivos',
              'Segurança empresarial',
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span className="text-text-secondary">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-text-secondary text-sm">
          <p>© 2024 Sentinel</p>
        </div>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-8 py-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
