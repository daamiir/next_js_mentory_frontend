"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

export default function ErrorToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const params = new URLSearchParams(searchParams);

  const isFail = searchParams.get("fail") === "true";

  return (
    <div>
      <p>
        fail:
        <span className={isFail ? "text-green-500" : "text-red-500"}>
          {isFail ? " true" : " false"}
        </span>
      </p>
      <button
        className={`border px-4 py-2 rounded ${isFail ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}
        onClick={() => {
          params.set("fail", isFail ? "false" : "true");
          router.replace(`${pathname}?${params.toString()}`);
        }}
      >
        {isFail ? "Simulate Success" : "Simulate Failure"}
      </button>
    </div>
  );
}
