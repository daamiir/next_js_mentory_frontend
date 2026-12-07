import type { ReactNode } from "react";

export default function CatalogLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <section className="space-y-6">
      <div className="pb-3">
        <h1 className="text-xl font-semibold">Catalog</h1>
      </div>
      {children}
    </section>
  );
}
