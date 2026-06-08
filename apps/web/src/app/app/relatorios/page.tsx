import { Card, CardContent } from '@/components/Card';

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Relatórios</h1>
        <p className="text-text-secondary">Gere relatórios executivos de suas análises</p>
      </div>

      <Card>
        <CardContent className="text-center py-12">
          <p className="text-text-secondary">
            Relatórios estarão disponíveis após processar suas primeiras importações.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
