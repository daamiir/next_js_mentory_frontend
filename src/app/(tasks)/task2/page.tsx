import Link from "next/link";

export default function Task2Page() {
  return (
    <div>
      <h3 className="text-lg font-semibold">Task 2 Page</h3>
      <div className="mt-4">
        <Link href="/task2/catalog" className="border py-2 px-4">
          Start
        </Link>
      </div>
    </div>
  );
}
