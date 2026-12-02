import BookCard from "@/components/BookCard";

export default function BookGrid({ books, generoAtivo, emprestimos, onEmprestar }) {
  const visiveis = generoAtivo === "Todos" ? books : books.filter((b) => b.genre === generoAtivo);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {visiveis.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          emprestado={emprestimos.includes(book.id)}
          onEmprestar={onEmprestar}
        />
      ))}
    </div>
  );
}