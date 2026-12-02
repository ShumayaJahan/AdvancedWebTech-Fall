import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-blue-900">
        Welcome, {student.name}
      </h1>

      <section className="rounded-lg border bg-white p-4 shadow-sm">
        <h2 className="mb-2 text-xl font-semibold">Student Info</h2>
        <p>
          <span className="font-medium">Name:</span> {student.name}
        </p>
        <p>
          <span className="font-medium">ID:</span> {student.id}
        </p>
        <p className="mt-2 font-medium">Completed courses:</p>
        <div className="mt-1 flex flex-wrap gap-2">
          {student.completed.map((c) => (
            <span
              key={c}
              className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-800"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-lg border bg-white p-4 shadow-sm">
        <h2 className="mb-2 text-xl font-semibold">Registration Rules</h2>
        <p className="mb-2 text-sm text-gray-600">
          Checked in this order every time you click Take:
        </p>
        <ol className="list-decimal space-y-1 pl-6">
          <li>No duplicate: you cannot take the same course twice.</li>
          <li>Prerequisite: every prerequisite must be in your completed courses.</li>
          <li>Seat limit: the course must have fewer than {MAX_SEATS} students.</li>
          <li>Credit limit: total registered credits must stay at {MAX_CREDITS} or less.</li>
        </ol>
      </section>

      <Link
        href="/registration/register"
        className="inline-block rounded bg-blue-700 px-5 py-2 font-semibold text-white hover:bg-blue-800"
      >
        Start Registration
      </Link>
    </div>
  );
}
