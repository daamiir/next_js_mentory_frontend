import { redirect } from "next/navigation";

const LOCAL_BASE = "http://localhost" as const;

function getSafeRedirectPath(path: string): string {
  const FALLBACK = "/task3/catalog" as const;

  if (
    !path ||
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.includes("://") ||
    path.includes("\\") ||
    path.match("[\u0000-\u001F\u007F]")
  ) {
    return FALLBACK;
  }

  try {
    const parsed = new URL(path, LOCAL_BASE);

    if (
      parsed.origin !== LOCAL_BASE ||
      !parsed.pathname.startsWith("/") ||
      parsed.pathname.startsWith("//")
    )
      return FALLBACK;
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return FALLBACK;
  }
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo: string | string[] | undefined }>;
}) {
  const { returnTo } = await searchParams;

  if (returnTo) {
    const path = Array.isArray(returnTo) ? returnTo[0] : returnTo;
    redirect(getSafeRedirectPath(path));
  }
  redirect("/task3/catalog");
}
