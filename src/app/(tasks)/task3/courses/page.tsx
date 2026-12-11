import { redirect } from "next/navigation";

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo: string | string[] | undefined }>;
}) {
  const { returnTo } = await searchParams;

  const getSafeRedirectPath = (path: string) => {
    if (
      !path.startsWith("/") ||
      path.startsWith("//") ||
      path.includes("://") ||
      path.includes("\\")
    ) {
      return "/task3/catalog";
    }

    return path;
  };

  if (returnTo) {
    const path = Array.isArray(returnTo) ? returnTo[0] : returnTo;
    redirect(getSafeRedirectPath(path.trim()));
  }
  redirect("/task3/catalog");
}
