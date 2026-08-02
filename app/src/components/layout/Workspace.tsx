"use client";

import { useState, type ReactNode } from "react";
import EstateManager from "@/components/estate/EstateManager";
import Header from "./Header";
import Sidebar, { type Section } from "./Sidebar";

type WorkspaceProps = {
  dashboard: ReactNode;
};

export default function Workspace({ dashboard }: WorkspaceProps) {
  const [activeSection, setActiveSection] =
    useState<Section>("Dashboard");

  function renderSection() {
    if (activeSection === "Dashboard") {
      return dashboard;
    }

    if (activeSection === "Estates") {
      return <EstateManager />;
    }

    return (
      <main className="mx-auto max-w-7xl p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
          Estate Catalog Pro
        </p>

        <h1 className="mt-2 text-4xl font-bold text-stone-800">
          {activeSection}
        </h1>

        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
          <p className="text-stone-600">
            The {activeSection} workspace is ready for its next build.
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100 md:flex">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      <div className="min-w-0 flex-1">
        <Header />
        {renderSection()}
      </div>
    </div>
  );
}