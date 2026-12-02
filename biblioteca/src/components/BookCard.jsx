const coresPorGenero = {
  Romance: "bg-rose-400",
  "Mangá": "bg-red-500",
  Autoajuda: "bg-purple-400",
  "Fábula": "bg-amber-400",
};

export default function BookCard({ book }) {
  const { title, author, genre, pages } = book;

  return (
    <article className="group overflow-hidden rounded-xl border border-stone-200 bg-white transition-shadow hover:shadow-lg">
      <div className={`flex h-32 items-center justify-center overflow-hidden ${coresPorGenero[genre]}`}>
        <span className="text-5xl font-bold text-white transition-transform group-hover:scale-125">
          {title[0]}
        </span>
      </div>
      <div className="space-y-1 p-4">
        <h3 className="leading-snug font-semibold">{title}</h3>
        <p className="text-sm text-stone-500">
          {author} · {pages} p.
        </p>
        <p className="text-xs text-stone-500">{genre}</p>
      </div>
    </article>
  );
}