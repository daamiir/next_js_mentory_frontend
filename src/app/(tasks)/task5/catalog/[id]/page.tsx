import { notFound } from "next/navigation";
import { getCourseById } from "../../lib/courses";
import Link from "next/link";
import FavoriteButton from "../components/FavoriteButton";

export default async function CourseDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ fail?: string }>;
}) {
  const { id } = await params;
  const { fail } = await searchParams;
  const course = await getCourseById(id, fail === "true");

  if (!course) {
    notFound();
  }

  return (
    <div>
      <Link href="/task5/catalog" className="border ">
        Back to the Catalog
      </Link>

      <h3 className="text-lg font-semibold">Course Details Page</h3>

      <div>
        <p>Title: {course.title}</p>
        <p>Category: {course.category}</p>
        <p>Seats: {course.seats}</p>
        <p>Version: {course.version}</p>
      </div>

      <FavoriteButton id={course.id} title={course.title} />
    </div>
  );
}
