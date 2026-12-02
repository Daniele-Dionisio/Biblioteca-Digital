export default function BookGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-40 rounded-xl border border-stone-200 bg-white p-4 text-stone-400">
          Livro {i + 1}
        </div>
      ))}
    </div>
  );
}