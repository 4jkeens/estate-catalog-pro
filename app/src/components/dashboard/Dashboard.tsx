import ActionCard from "./ActionCard";
import StatCard from "./StatCard";

export default function Dashboard() {
  return (
    <main className="mx-auto max-w-7xl p-8">
      <h2 className="mb-8 text-4xl font-bold text-stone-800">
        Welcome back Jason 👋
      </h2>

      <div className="grid gap-6 md:grid-cols-4">
        <ActionCard
          emoji="📷"
          title="Scan Item"
          subtitle="Photograph a new item"
        />

        <ActionCard
          emoji="🔳"
          title="Scan QR"
          subtitle="Open an existing item"
        />

        <ActionCard
          emoji="📦"
          title="Scan UPC"
          subtitle="Retail barcode lookup"
        />

        <ActionCard
          emoji="📚"
          title="Research Queue"
          subtitle="Review AI pricing"
        />
      </div>

      <section className="mt-10 rounded-xl bg-white p-8 shadow">
        <h2 className="text-2xl font-bold">Wicks Estate</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-5">
          <StatCard title="Items" value="147" />
          <StatCard title="Ready" value="92" />
          <StatCard title="Research" value="31" />
          <StatCard title="Review" value="24" />
          <StatCard title="Value" value="$18,740" />
        </div>
      </section>
    </main>
  );
}