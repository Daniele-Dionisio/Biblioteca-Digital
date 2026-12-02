import Header from "@/components/Header";
import BookGrid from "@/components/BookGrid";
import Footer from "@/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-blue-300 text-stone-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <BookGrid />
      </main>
      <Footer />
    </div>
  );
}