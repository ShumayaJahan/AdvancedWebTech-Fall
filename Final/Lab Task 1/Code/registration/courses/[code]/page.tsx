import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const full = course.enrolled >= MAX_SEATS;

  return (
    <div className="space-y-4">
      <Link href="/registration/courses" className="text-sm text-blue-700 underline">
        ← Back to courses
      </Link>

      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-blue-900">
          {course.code}: {course.name}
        </h1>
        <p className="mt-3">
          <span className="font-medium">Credits:</span> {course.credits}
        </p>
        <p>
          <span className="font-medium">Prerequisite:</span>{" "}
          {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}
        </p>
        <p>
          <span className="font-medium">Seats:</span> {course.enrolled} /{" "}
          {MAX_SEATS}{" "}
          {full ? (
            <span className="font-bold text-red-600">(FULL)</span>
          ) : (
            <span className="text-green-700">
              ({MAX_SEATS - course.enrolled} seats left)
            </span>
          )}
        </p>

        <p className="mt-4 text-lg font-semibold">
          {missing ? (
            <span className="text-red-600">Not eligible: missing {missing}</span>
          ) : (
            <span className="text-green-700">Eligible</span>
          )}
        </p>
      </div>
    </div>
  );
}
