"use client";

import { useRouter } from "next/navigation";
import ErrorToggle from "./ErrorToggle";
import { startTransition } from "react";

const CourseError = ({ reset, error }: { reset: () => void; error: Error }) => {
  const router = useRouter();

  return (
    <div>
      <h3 className="text-red-600">{error.message}</h3>
      <button
        className="border px-4 py-2 rounded hover:bg-black hover:text-white transition-colors"
        onClick={() =>
          startTransition(() => {
            router.refresh();
            reset();
          })
        }
      >
        Reset
      </button>
      <ErrorToggle />
    </div>
  );
};

export default CourseError;
