"use client";

type Section =
  | "Dashboard"
  | "Estates"
  | "Capture"
  | "Research"
  | "Product Library"
  | "QR Labels"
  | "Settings";

type SidebarProps = {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
};

const navigation: { icon: string; label: Section }[] = [
  { icon: "🏠", label: "Dashboard" },
  { icon: "🏡", label: "Estates" },
  { icon: "📷", label: "Capture" },
  { icon: "🔍", label: "Research" },
  { icon: "📚", label: "Product Library" },
  { icon: "🏷️", label: "QR Labels" },
  { icon: "⚙️", label: "Settings" },
];

export default function Sidebar({
  activeSection,
  onSectionChange,
}: SidebarProps) {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-stone-700 bg-stone-900 text-white md:flex md:flex-col">
      <div className="border-b border-stone-700 px-6 py-6">
        <h2 className="text-xl font-bold">Estate Catalog Pro</h2>
        <p className="mt-1 text-xs text-stone-400">
          Professional workspace
        </p>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = activeSection === item.label;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onSectionChange(item.label)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                isActive
                  ? "bg-green-700 text-white"
                  : "text-stone-300 hover:bg-stone-800 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-stone-700 p-4">
        <div className="rounded-xl bg-stone-800 p-4">
          <p className="font-semibold">Jason Keen</p>
          <p className="mt-1 text-xs text-stone-400">Administrator</p>
        </div>
      </div>
    </aside>
  );
}

export type { Section };