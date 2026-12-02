import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LoanPanel({ livros, onDevolver }) {
  return (
    <Card>
      <CardContent className="space-y-3">
        <h2 className="font-semibold">Empréstimos ativos</h2>
        {livros.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum livro emprestado. Escolha um no catálogo.</p>
        ) : (
          <ul className="space-y-2">
            {livros.map(({ id, title }) => (
              <li key={id} className="flex items-center justify-between gap-2 text-sm">
                <span>{title}</span>
                <Button size="sm" variant="outline" onClick={() => onDevolver(id)}>
                  Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}