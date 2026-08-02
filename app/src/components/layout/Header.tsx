export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-800">
            Estate Catalog Pro
          </h1>

          <p className="text-stone-500">
            Capture once. Research forever.
          </p>
        </div>

        <div className="flex gap-3">
          <button className="rounded-lg border border-stone-300 px-4 py-2 hover:bg-stone-100">
            Settings
          </button>

          <button className="rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800">
            + New Estate
          </button>
        </div>
      </div>
    </header>
  );
}