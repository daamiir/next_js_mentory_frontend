"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tasks = [
  { id: 1, label: "Task 1", href: "/task1" },
  { id: 2, label: "Task 2", href: "/task2" },
  { id: 3, label: "Task 3", href: "/task3" },
  { id: 4, label: "Task 4", href: "/task4" },
  { id: 5, label: "Task 5", href: "/task5" },
];

export function TaskNav() {
  const pathname = usePathname();

  return (
    <div className="border-b">
      <div className="mx-auto max-w-4xl flex items-center gap-2 px-4 py-2">
        {tasks.map((task) => {
          const isActive = pathname.startsWith(task.href);

          return (
            <Link
              key={task.id}
              href={task.href}
              className={`border-2 px-2 py-1 transition-colors ${
                isActive
                  ? "bg-black text-white border-black"
                  : "hover:bg-black hover:text-white"
              }`}
            >
              {task.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
