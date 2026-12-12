import { notFound } from "next/navigation";
import { getCourseById } from "../../lib/courses";
import Link from "next/link";
import type { Metadata } from "next";

type MetadataProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: MetadataProps): Promise<Metadata> {
  const { id } = await params;

  const course = await getCourseById(id);

  if (!course) {
    return {
      title: "Course not found",
      description: "The requested course could not be found.",
    };
  }

  return {
    title: course.title,
    description: `Course ${course.title} (${course.category}): ${course.seats} seats available.`,
  };
}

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
      <Link href="/task4/catalog" className="border ">
        Back to the Catalog
      </Link>

      <h1 className="text-lg font-semibold">{course.title}</h1>

      <div>
        <p>Title: {course.title}</p>
        <p>Category: {course.category}</p>
        <p>Seats: {course.seats}</p>
        <p>Version: {course.version}</p>
      </div>
    </div>
  );
}
