import { useState } from "react";
import { books, genres } from "@/data/books";
import { emit } from "@/lib/eventBus";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]); 
  const [tema, setTema] = useState("light");
  const [mostrarAtividade, setMostrarAtividade] = useState(true);

  const livrosEmprestados = books.filter((b) => emprestimos.includes(b.id));

  function escolherGenero(genero) {
    setGeneroAtivo(genero);
    emit(`Filtro aplicado: ${genero}`);
  }

  function emprestar(book) {
    if (!book.available || emprestimos.includes(book.id)) return;
    setEmprestimos((anteriores) => [...anteriores, book.id]); // imutável
    emit(`Livro emprestado: ${book.title}`);
  }

  function devolver(id) {
    const livro = books.find((b) => b.id === id);
    setEmprestimos((anteriores) => anteriores.filter((x) => x !== id));
    emit(`Livro devolvido: ${livro.title}`);
  }

  return (
    <div className={tema === "dark" ? "dark" : ""}>
      <div className="min-h-screen bg-blue-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
        <Header
          totalEmprestimos={emprestimos.length}
          tema={tema}
          onToggleTema={() => setTema((t) => (t === "dark" ? "light" : "dark"))}
        />
        <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 xl:grid-cols-[1fr_20rem]">
          <section id="catalogo" className="space-y-4">
            <FilterBar genres={genres} generoAtivo={generoAtivo} onChange={escolherGenero} />
            <BookGrid books={books} generoAtivo={generoAtivo} emprestimos={emprestimos} onEmprestar={emprestar} />
          </section>
          <aside id="reserva" className="space-y-4">
            <LoanPanel livros={livrosEmprestados} onDevolver={devolver} />
            <ReservationForm />
            <Button variant="outline" size="sm" onClick={() => setMostrarAtividade((v) => !v)}>
              {mostrarAtividade ? "Fechar atividade" : "Abrir atividade"}
            </Button>
            {mostrarAtividade && <ActivityPanel />}
          </aside>
        </main>
        <Footer />
      </div>
    </div>
  );
}