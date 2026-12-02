import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold text-blue-900">Offered Courses</h1>
      <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-3">Code</th>
              <th className="p-3">Name</th>
              <th className="p-3">Credits</th>
              <th className="p-3">Prerequisite</th>
              <th className="p-3">Seats</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((c) => (
              <tr key={c.code} className="border-t">
                <td className="p-3 font-medium text-blue-700">
                  <Link
                    href={`/registration/courses/${c.code.replace(" ", "-")}`}
                    className="underline"
                  >
                    {c.code}
                  </Link>
                </td>
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.credits}</td>
                <td className="p-3">
                  {c.prereq.length === 0 ? "None" : c.prereq.join(", ")}
                </td>
                <td className="p-3">
                  {c.enrolled} / {MAX_SEATS}
                </td>
                <td className="p-3">
                  {c.enrolled >= MAX_SEATS ? (
                    <span className="font-bold text-red-600">FULL</span>
                  ) : (
                    <span className="text-green-700">
                      {MAX_SEATS - c.enrolled} seats left
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
