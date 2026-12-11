import courses from "../../../courses.json";

export interface Course {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
}

export async function getCourseById(
  id: string,
  fail = false,
): Promise<Course | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (fail) {
    throw new Error("ERROR: unable to fetch course data.");
  }

  return (courses as Course[]).find((course) => course.id === id);
}
