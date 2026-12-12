import Link from "next/link";
import type { ReactNode } from "react";

export default function Task5Layout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div>
      <Link href="/task5/catalog" className="border-b">
        Catalog
      </Link>

      <div className="py-4">{children}</div>
    </div>
  );
}
