export default function FilterBar({ genres, generoAtivo, onChange }) {
  const opcoes = ["Todos", ...genres];
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Filtrar por gênero">
      {opcoes.map((genero) => {
        const ativo = genero === generoAtivo;
        return (
          <button
            key={genero}
            aria-pressed={ativo}
            onClick={() => onChange(genero)}
            className={`rounded-md border px-3 py-1 text-sm transition-colors focus:ring-2 focus:ring-emerald-600 focus:outline-none ${
              ativo
                ? "border-emerald-700 bg-emerald-700 text-white"
                : "border-stone-300 bg-white hover:bg-emerald-50"
            }`}
          >
            {genero}
          </button>
        );
      })}
    </nav>
  );
}