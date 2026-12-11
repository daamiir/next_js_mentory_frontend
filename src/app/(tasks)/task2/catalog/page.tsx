import Link from "next/link";
import courses from "../../../courses.json";

interface Course {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
}

export default function CoursesPage() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course: Course) => (
        <div
          key={course.id}
          className="flex flex-col justify-between rounded-md border border-neutral-200 p-4"
        >
          <div>
            <div className="flex items-center justify-between text-xs text-neutral-500">
              <span>{course.category}</span>
              <span>v{course.version}</span>
            </div>

            <h2 className="mt-2 text-base font-medium text-neutral-900">
              {course.title}
            </h2>
          </div>

          <div className="mt-6 flex items-center justify-between pt-3 text-xs text-neutral-600">
            <span>Seats</span>
            <span className="font-medium text-neutral-900">{course.seats}</span>
          </div>
          <Link
            href={`/task2/catalog/${course.id}`}
            className="border px-4 py-2 rounded hover:bg-black hover:text-white transition-colors"
          >
            Open
          </Link>
        </div>
      ))}
    </div>
  );
}
