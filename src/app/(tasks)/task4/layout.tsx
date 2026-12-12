import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | Next JS",
    default: "Next JS",
  },
};

export default function Task4Layout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div>
      <Link href="/task4/catalog" className="border-b">
        Catalog
      </Link>

      <div className="py-4">{children}</div>
    </div>
  );
}
