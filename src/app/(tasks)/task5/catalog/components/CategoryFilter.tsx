"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const CategoryFilter = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") ?? "";

  const updateCategory = (nextCategory: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextCategory) {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <div className="flex gap-2">
      <div>
        <label htmlFor="category" className="">
          Filter by Category:
        </label>
        <select
          id="category"
          value={currentCategory}
          onChange={(e) => updateCategory(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="">All</option>
          <option value="frontend">frontend</option>
          <option value="fullstack">fullstack</option>
          <option value="quality">quality</option>
        </select>
      </div>
      <div>
        <button
          type="button"
          className="border px-2 py-1 rounded"
          onClick={() => updateCategory("")}
        >
          reset
        </button>
      </div>
    </div>
  );
};

export default CategoryFilter;
