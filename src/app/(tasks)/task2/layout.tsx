import Link from "next/link";
import type { ReactNode } from "react";

export default function Task2Layout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div>
      <Link href="/task2/catalog" className="border-b">
        Catalog
      </Link>

      <div className="py-4">{children}</div>
    </div>
  );
}
