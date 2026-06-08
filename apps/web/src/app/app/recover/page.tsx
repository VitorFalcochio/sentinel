import { Card, CardContent } from '@/components/Card';

export default function RecoverPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Sentinel Recover</h1>
        <p className="text-text-secondary">Recupere valores perdidos em suas finanças</p>
      </div>

      <Card>
        <CardContent className="text-center py-12">
          <p className="text-text-secondary">
            Esta página está em desenvolvimento. Comece importando transações para ver as análises.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
