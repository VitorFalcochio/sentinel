'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';
import { Upload, FileText, Trash2, Eye } from 'lucide-react';
import { useImports } from '@/lib/context';

export default function ImportsPage() {
  const { imports, deleteImport } = useImports();

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'processing':
        return 'info';
      case 'failed':
        return 'critical';
      default:
        return 'low';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Concluído';
      case 'processing':
        return 'Processando';
      case 'failed':
        return 'Falha';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Importações</h1>
          <p className="text-text-secondary">Histórico de uploads e processamentos</p>
        </div>

        <Link href="/app/importacoes/nova">
          <Button variant="primary">Importar Arquivo</Button>
        </Link>
      </div>

      {imports.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="mx-auto text-text-secondary mb-4" size={48} />
          <h3 className="text-lg font-semibold mb-2">Nenhuma importação ainda</h3>
          <p className="text-text-secondary mb-6 max-w-md mx-auto">
            Comece enviando um arquivo CSV com suas transações financeiras para análise.
          </p>

          <Link href="/app/importacoes/nova">
            <Button variant="primary">
              <Upload size={18} />
              Enviar Primeiro CSV
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {imports.map((imp) => (
            <Card key={imp.id} className="hover:border-primary transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="text-text-secondary" size={20} />
                      <div>
                        <h3 className="font-semibold text-text-primary">{imp.fileName}</h3>
                        <p className="text-sm text-text-secondary">{formatSize(imp.fileSize)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <Badge variant={getStatusColor(imp.status as any)}>
                        {getStatusLabel(imp.status)}
                      </Badge>

                      <span className="text-text-secondary">
                        {imp.rowCount} linhas
                      </span>

                      <span className="text-text-secondary">
                        {formatDate(imp.uploadedAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      title="Visualizar detalhes"
                      onClick={() => {
                        // Futura integração para ver detalhes
                      }}
                    >
                      <Eye size={18} />
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      title="Deletar importação"
                      onClick={() => {
                        if (confirm('Tem certeza que deseja deletar esta importação?')) {
                          deleteImport(imp.id);
                        }
                      }}
                    >
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
