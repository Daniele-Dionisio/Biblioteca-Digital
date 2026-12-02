import { Button } from "@/components/ui/button";

export default function FilterBar({ genres, generoAtivo, onChange }) {
  const opcoes = ["Todos", ...genres];
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Filtrar por gênero">
      {opcoes.map((genero) => {
        const ativo = genero === generoAtivo;
        return (
          <Button
            key={genero}
            size="sm"
            variant={ativo ? "default" : "outline"}
            aria-pressed={ativo}
            onClick={() => onChange(genero)}
          >
            {genero}
          </Button>
        );
      })}
    </nav>
  );
}