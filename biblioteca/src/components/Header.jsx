export default function Header() {
  return (
    <header className="border-b border-stone-200 bg-blue-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <h1 className="text-xl font-bold tracking-tight">Biblioteca Vibe</h1>
        <span className="hidden text-sm text-stone-500 sm:inline">Especialista em emprestimo de livros</span>
      </div>
    </header>
  );
}