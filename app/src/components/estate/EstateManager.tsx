"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Estate = {
  id: string;
  name: string;
  location: string | null;
  status: string;
  item_count: number;
  created_at: string;
};

export default function EstateManager() {
  const [estates, setEstates] = useState<Estate[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    void loadEstates();
  }, []);

  async function loadEstates() {
    setLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("estates")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
      return;
    }

    setEstates(data ?? []);
    setLoading(false);
  }

  async function createEstate() {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setErrorMessage("Please enter an estate name.");
      return;
    }

    setSaving(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("estates")
      .insert({
        name: trimmedName,
        location: location.trim() || null,
        status: "Active",
        item_count: 0,
      })
      .select()
      .single();

    if (error) {
      setErrorMessage(error.message);
      setSaving(false);
      return;
    }

    setEstates((current) => [data, ...current]);
    setName("");
    setLocation("");
    setShowForm(false);
    setSaving(false);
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
            Create an estate and store it in your cloud database.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setErrorMessage("");
            setShowForm(true);
          }}
          className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
        >
          + Create Estate
        </button>
      </div>

      {errorMessage && (
        <div className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-red-800">
          {errorMessage}
        </div>
      )}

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
              onClick={() => void createEstate()}
              disabled={saving}
              className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Create Estate"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setName("");
                setLocation("");
                setErrorMessage("");
              }}
              disabled={saving}
              className="rounded-xl border border-stone-300 px-5 py-3 font-semibold text-stone-700 hover:bg-stone-100"
            >
              Cancel
            </button>
          </div>
        </section>
      )}

      <section className="mt-8">
        {loading ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-8 text-stone-600 shadow-sm">
            Loading estates...
          </div>
        ) : estates.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
            <h2 className="text-xl font-bold text-stone-800">
              No estates yet
            </h2>

            <p className="mt-2 text-stone-500">
              Create your first estate to begin cataloging items.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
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
                      {estate.location || "No location entered"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-stone-100 px-4 py-3 text-center">
                    <p className="text-2xl font-bold text-stone-800">
                      {estate.item_count}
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
          </div>
        )}
      </section>
    </main>
  );
}