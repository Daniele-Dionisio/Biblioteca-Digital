import { useState } from "react";
import { books, genres } from "@/data/books";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import Footer from "@/components/Footer";

export default function App() {
  // Estado elevado: o gênero vive aqui e desce por props
  const [generoAtivo, setGeneroAtivo] = useState("Todos");

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Header />
      <main id="catalogo" className="mx-auto max-w-6xl space-y-4 px-4 py-6">
        <FilterBar genres={genres} generoAtivo={generoAtivo} onChange={setGeneroAtivo} />
        <BookGrid books={books} generoAtivo={generoAtivo} />
      </main>
      <Footer />
    </div>
  );
}