import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import "./globals.css";
import { TaskNav } from "./components/TaskNav";

export const metadata: Metadata = {
  title: "Next JS",
  description: "Course tasks",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<div>Loading...</div>}>
          <TaskNav />
        </Suspense>
        <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
