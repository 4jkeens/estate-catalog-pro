"use client";

import { useState } from "react";

type Estate = {
  id: number;
  name: string;
  location: string;
  items: number;
  status: "Active" | "Archived";
};

const startingEstates: Estate[] = [
  {
    id: 1,
    name: "Wicks Estate",
    location: "Spokane, Washington",
    items: 147,
    status: "Active",
  },
];

export default function EstateManager() {
  const [estates, setEstates] = useState<Estate[]>(startingEstates);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  function createEstate() {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return;
    }

    setEstates((current) => [
      ...current,
      {
        id: Date.now(),
        name: trimmedName,
        location: location.trim() || "Location not entered",
        items: 0,
        status: "Active",
      },
    ]);

    setName("");
    setLocation("");
    setShowForm(false);
  }

  return (
    <main className="mx-auto max-w-7xl p-6 md:p-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
            Estate Catalog Pro
          </p>

          <h1 className="mt-2 text-4xl font-bold text-stone-800">
            Estates
          </h1>

          <p className="mt-2 text-stone-600">
            Create an estate, open an existing estate, or archive completed work.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
        >
          + Create Estate
        </button>
      </div>

      {showForm && (
        <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-stone-800">
            New Estate
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-stone-700">
                Estate name
              </span>

              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Example: Smith Estate"
                className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-green-700"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-stone-700">
                Location
              </span>

              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Example: Spokane, Washington"
                className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-green-700"
              />
            </label>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={createEstate}
              className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
            >
              Create Estate
            </button>

            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-stone-300 px-5 py-3 font-semibold text-stone-700 hover:bg-stone-100"
            >
              Cancel
            </button>
          </div>
        </section>
      )}

      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        {estates.map((estate) => (
          <article
            key={estate.id}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-green-700">
                  {estate.status}
                </p>

                <h2 className="mt-1 text-2xl font-bold text-stone-800">
                  {estate.name}
                </h2>

                <p className="mt-1 text-sm text-stone-500">
                  {estate.location}
                </p>
              </div>

              <div className="rounded-xl bg-stone-100 px-4 py-3 text-center">
                <p className="text-2xl font-bold text-stone-800">
                  {estate.items}
                </p>

                <p className="text-xs uppercase tracking-wide text-stone-500">
                  Items
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                className="rounded-xl bg-stone-900 px-4 py-3 font-semibold text-white hover:bg-stone-800"
              >
                Open Estate
              </button>

              <button
                type="button"
                className="rounded-xl border border-stone-300 px-4 py-3 font-semibold text-stone-700 hover:bg-stone-100"
              >
                Print QR Labels
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}