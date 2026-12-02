export default function Footer() {
  return (
    <footer className="mt-10 border-t border-stone-200 dark:border-stone-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-black sm:flex-row sm:justify-between">
        <p>Funcionamento: seg a sex, 8h às 18h </p>
        <p>
          <a className=" hover:text-purple-900 ">
            Catálogo
          </a>{" "}
          ·{" "}
          <a className=" hover:text-purple-900">
            Reservas
          </a>
        </p>
      </div>
    </footer>
  );
}