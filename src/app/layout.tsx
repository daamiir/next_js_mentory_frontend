import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next JS",
  description: "Course tasks",
};

const tasks = [{ id: 1, label: "Task 1", href: "/task1" }];

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="border-b">
          <div className="mx-auto max-w-4xl flex items-center gap-2 px-4 py-2">
            {tasks.map((task) => (
              <Link
                key={task.id}
                href={task.href}
                className="border-2 px-2 py-1 hover:bg-black hover:text-white transition-colors "
              >
                {task.label}
              </Link>
            ))}
          </div>
        </div>
        <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
