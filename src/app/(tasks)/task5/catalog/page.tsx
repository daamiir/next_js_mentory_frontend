import Link from "next/link";
import courses from "../../../courses.json";
import CategoryFilter from "./components/CategoryFilter";
import { Suspense } from "react";
import FavoriteButton from "./components/FavoriteButton";

interface Course {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const filteredCourses = category
    ? courses.filter(
        (course: Course) =>
          course.category.toLowerCase() === category.toLowerCase(),
      )
    : courses;

  return (
    <div className="flex flex-col gap-2">
      <Suspense fallback={<div>Loading...</div>}>
        <CategoryFilter />
      </Suspense>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course: Course) => (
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
              <span className="font-medium text-neutral-900">
                {course.seats}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <Link
                href={`/task5/catalog/${course.id}`}
                className="flex justify-center items-center border px-4 py-2 rounded hover:bg-black hover:text-white transition-colors"
              >
                Open
              </Link>
              <FavoriteButton id={course.id} title={course.title} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
