'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';
import { ChevronLeft, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { useState, useRef } from 'react';
import { useImports } from '@/lib/context';

export default function NewImportPage() {
  const router = useRouter();
  const { addImport } = useImports();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [uploadError, setUploadError] = useState('');

  const validateFile = (file: File): boolean => {
    if (!file.name.endsWith('.csv')) {
      setUploadError('Apenas arquivos CSV são aceitos');
      return false;
    }

    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.size > maxSize) {
      setUploadError('Arquivo muito grande (máximo 100MB)');
      return false;
    }

    return true;
  };

  const processFile = async (file: File) => {
    if (!validateFile(file)) {
      setUploadStatus('error');
      return;
    }

    setSelectedFile(file);
    setUploadError('');
    setUploadStatus('idle');
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadError('Selecione um arquivo primeiro');
      setUploadStatus('error');
      return;
    }

    setUploading(true);
    setUploadStatus('idle');

    try {
      // Simular upload (em produção, enviar para API)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Adicionar importação ao Context
      addImport(selectedFile);

      setUploadStatus('success');
      setUploading(false);

      // Redirecionar para histórico após 2 segundos
      setTimeout(() => {
        router.push('/app/importacoes');
      }, 1500);
    } catch (error) {
      setUploadStatus('error');
      setUploadError('Erro ao fazer upload do arquivo');
      setUploading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Link href="/app/importacoes" className="flex items-center gap-2 text-text-secondary hover:text-text-primary">
        <ChevronLeft size={20} />
        Voltar
      </Link>

      <div>
        <h1 className="text-4xl font-bold mb-2">Importar Transações</h1>
        <p className="text-text-secondary">Envie um arquivo CSV com seus dados financeiros</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Area */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Enviar Arquivo</CardTitle>
              <CardDescription>Arraste um arquivo CSV ou clique para selecionar</CardDescription>
            </CardHeader>
            <CardContent>
              {!selectedFile ? (
                <>
                  <div
                    className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer ${
                      dragActive
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={48} className="mx-auto mb-4 text-text-secondary" />

                    <h3 className="font-semibold text-text-primary mb-2">Arraste seu arquivo aqui</h3>
                    <p className="text-text-secondary mb-6">ou</p>

                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleFileSelect}
                      ref={fileInputRef}
                      hidden
                    />

                    <Button variant="primary" onClick={() => fileInputRef.current?.click()}>
                      Selecionar Arquivo
                    </Button>
                  </div>

                  <div className="mt-6 p-4 bg-info/10 border border-info/20 rounded-lg text-sm text-info">
                    <strong>Formatos aceitos:</strong> CSV (até 100 MB)
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-surface rounded-lg p-6 border border-primary/30">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                          <CheckCircle size={20} className="text-primary" />
                          Arquivo Selecionado
                        </h3>
                        <p className="text-text-primary font-mono text-sm">{selectedFile.name}</p>
                        <p className="text-text-secondary text-sm mt-1">
                          {(selectedFile.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                      <Badge variant="success">Pronto</Badge>
                    </div>

                    {uploadStatus === 'error' && (
                      <div className="mt-4 p-3 bg-critical/20 border border-critical/30 rounded-lg text-sm text-critical flex items-start gap-2">
                        <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                        <span>{uploadError}</span>
                      </div>
                    )}

                    {uploadStatus === 'success' && (
                      <div className="mt-4 p-3 bg-primary/20 border border-primary/30 rounded-lg text-sm text-primary flex items-start gap-2">
                        <CheckCircle size={18} className="mt-0.5 flex-shrink-0" />
                        <span>Upload concluído com sucesso! Redirecionando...</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => {
                        setSelectedFile(null);
                        setUploadStatus('idle');
                        setUploadError('');
                      }}
                      disabled={uploading}
                      className="flex-1"
                    >
                      Escolher Outro
                    </Button>

                    <Button
                      variant="primary"
                      size="lg"
                      onClick={handleUpload}
                      isLoading={uploading}
                      disabled={uploading}
                      className="flex-1"
                    >
                      {uploading ? 'Enviando...' : 'Fazer Upload'}
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Expected Columns */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Colunas Esperadas</CardTitle>
              <CardDescription>Seu CSV pode ter variações, mapeamos automaticamente</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Obrigatórios:</span>
                  <span className="text-text-primary">Data, Descrição, Valor</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Recomendados:</span>
                  <span className="text-text-primary">Fornecedor, Referência, Método de Pagamento</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Help Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Dicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <h4 className="font-semibold text-text-primary mb-1">Preparar seu arquivo</h4>
                <p className="text-text-secondary">
                  Exporte seus dados financeiros em formato CSV. Qualquer banco de dados ou aplicativo financeiro
                  consegue fazer isso.
                </p>
              </div>

              <div className="pt-3 border-t border-border">
                <h4 className="font-semibold text-text-primary mb-1">Nomenclatura</h4>
                <p className="text-text-secondary">
                  Os nomes das colunas não precisam ser exatos. Mapeamos automaticamente variações comuns.
                </p>
              </div>

              <div className="pt-3 border-t border-border">
                <h4 className="font-semibold text-text-primary mb-1">Privacidade</h4>
                <p className="text-text-secondary">
                  Seus dados são criptografados e processados de forma segura. Você pode excluir uma importação a
                  qualquer momento.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
