import Link from "next/link";
import type { ReactNode } from "react";

export default function Task1Layout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const links = [
    { href: "/task1/catalog", label: "Catalog" },
    { href: "/task1/about", label: "About" },
  ];

  return (
    <div>
      <nav className="flex gap-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="border-b">
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="py-4">{children}</div>
    </div>
  );
}
