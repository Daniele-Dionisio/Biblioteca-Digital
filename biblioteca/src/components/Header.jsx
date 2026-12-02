import { Button } from "@/components/ui/button";

export default function Header({ totalEmprestimos, tema, onToggleTema }) {
  return (
    <header className="border-b border-stone-200 bg-blue-300 dark:border-stone-800 dark:bg-stone-900/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Biblioteca Vibe</h1>
          <span className="hidden text-sm text-stone-800 sm:inline dark:text-stone-400">
            Especialista em emprestimo de livros
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100">
            {`Empréstimos (${totalEmprestimos})`}
          </span>
          <Button variant="outline" onClick={onToggleTema} aria-label="Alternar tema claro/escuro">
            {tema === "dark" ? "Claro" : "Escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}