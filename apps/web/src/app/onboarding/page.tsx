'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';
import { SentinelLogo } from '@/components/SentinelLogo';
import { CheckCircle } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: '',
    cnpj: '',
    sector: '',
    employeeRange: '',
    monthlyTransactionRange: '',
    financialSystem: '',
    userRole: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.preventDefault();

    if (step === 1) {
      if (!formData.companyName.trim()) {
        alert('Por favor, digite o nome da empresa');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    router.push('/app');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-12">
          <SentinelLogo size="lg" />
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= num
                    ? 'bg-primary text-background'
                    : 'bg-surface border border-border text-text-secondary'
                }`}
              >
                {step > num ? <CheckCircle size={20} /> : num}
              </div>
              {num < 3 && (
                <div className={`h-1 w-8 ${step > num ? 'bg-primary' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Content */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-2xl">
              {step === 1 && 'Informações da Empresa'}
              {step === 2 && 'Dados Financeiros'}
              {step === 3 && 'Tudo Pronto!'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Conte-nos sobre sua empresa'}
              {step === 2 && 'Como suas transações são estruturadas?'}
              {step === 3 && 'Você está pronto para começar'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">
              {/* Step 1 */}
              {step === 1 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Nome da Empresa
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Sua Empresa LTDA"
                      className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      CNPJ (Opcional)
                    </label>
                    <input
                      type="text"
                      name="cnpj"
                      value={formData.cnpj}
                      onChange={handleChange}
                      placeholder="XX.XXX.XXX/0001-XX"
                      className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Setor</label>
                    <select
                      name="sector"
                      value={formData.sector}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">Selecione um setor</option>
                      <option value="technology">Tecnologia</option>
                      <option value="finance">Finanças</option>
                      <option value="healthcare">Saúde</option>
                      <option value="retail">Varejo</option>
                      <option value="manufacturing">Manufatura</option>
                      <option value="other">Outro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Quantidade de Funcionários
                    </label>
                    <select
                      name="employeeRange"
                      value={formData.employeeRange}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">Selecione um range</option>
                      <option value="1-50">1 a 50</option>
                      <option value="51-200">51 a 200</option>
                      <option value="201-500">201 a 500</option>
                      <option value="501-1000">501 a 1.000</option>
                      <option value="1000+">Mais de 1.000</option>
                    </select>
                  </div>
                </>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Média Mensal de Transações
                    </label>
                    <select
                      name="monthlyTransactionRange"
                      value={formData.monthlyTransactionRange}
                      onChange={handleChange}
                      className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">Selecione um range</option>
                      <option value="1-100">1 a 100</option>
                      <option value="101-500">101 a 500</option>
                      <option value="501-1000">501 a 1.000</option>
                      <option value="1000+">Mais de 1.000</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Sistema Financeiro Utilizado
                    </label>
                    <input
                      type="text"
                      name="financialSystem"
                      value={formData.financialSystem}
                      onChange={handleChange}
                      placeholder="Ex: SAP, Oracle, ERP próprio"
                      className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Seu Cargo
                    </label>
                    <input
                      type="text"
                      name="userRole"
                      value={formData.userRole}
                      onChange={handleChange}
                      placeholder="Ex: CFO, Contador, Analista"
                      className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div className="text-center py-8">
                  <div className="mb-6">
                    <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Bem-vindo à Sentinel!</h3>
                    <p className="text-text-secondary mb-6">
                      Sua conta foi criada com sucesso. Agora você pode começar a importar suas transações.
                    </p>

                    <div className="bg-surface rounded-lg p-6 text-left space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-primary" />
                        <span className="text-text-primary">Análise automática de anomalias</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-primary" />
                        <span className="text-text-primary">Detecção de pagamentos duplicados</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-primary" />
                        <span className="text-text-primary">Relatórios executivos</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-primary" />
                        <span className="text-text-primary">Segurança em primeiro lugar</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-6">
                {step > 1 && (
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={(e) => {
                      e?.preventDefault();
                      setStep(step - 1);
                    }}
                    type="button"
                  >
                    Voltar
                  </Button>
                )}

                {step < 3 ? (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={(e) => handleNext(e)}
                    className="flex-1"
                    type="button"
                  >
                    Próximo
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleSubmit}
                    className="flex-1"
                    type="button"
                  >
                    Começar Análise
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
