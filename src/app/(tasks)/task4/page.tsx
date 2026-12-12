import Link from "next/link";

export default function Task4Page() {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold">Task 4 Page</h3>
      <div>
        <Link href="/task4/catalog" className="border py-2 px-4">
          Start
        </Link>
      </div>
    </div>
  );
}
