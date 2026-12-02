"use client";

import { useState } from "react";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  type Course,
} from "../data";

type Message = { text: string; type: "success" | "error" } | null;

function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (code: string) => void;
}) {
  const full = course.enrolled >= MAX_SEATS;
  return (
    <tr className="border-t">
      <td className="p-3 font-medium">{course.code}</td>
      <td className="p-3">{course.name}</td>
      <td className="p-3">{course.credits}</td>
      <td className="p-3">
        {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}
      </td>
      <td className="p-3">
        {course.enrolled} / {MAX_SEATS}{" "}
        {full ? (
          <span className="font-bold text-red-600">FULL</span>
        ) : (
          <span className="text-green-700">
            ({MAX_SEATS - course.enrolled} seats left)
          </span>
        )}
      </td>
      <td className="p-3">
        <button
          onClick={() => onTake(course.code)}
          className="rounded bg-blue-700 px-3 py-1 text-white hover:bg-blue-800"
        >
          Take
        </button>
      </td>
    </tr>
  );
}

function RegisteredList({
  registered,
  onDrop,
}: {
  registered: Course[];
  onDrop: (code: string) => void;
}) {
  const total = registered.reduce((sum, c) => sum + c.credits, 0);
  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold">Registered Courses</h2>
      {registered.length === 0 ? (
        <p className="text-gray-500">No courses registered yet.</p>
      ) : (
        <ul className="space-y-2">
          {registered.map((c) => (
            <li
              key={c.code}
              className="flex items-center justify-between rounded border p-2"
            >
              <span>
                {c.code} - {c.name} ({c.credits} cr)
              </span>
              <button
                onClick={() => onDrop(c.code)}
                className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 font-bold">
        Total credits: {total} / {MAX_CREDITS}
      </p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // 1. Duplicate
    if (registered.some((c) => c.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, type: "error" });
      return;
    }

    // 2. Prerequisite
    if (!course.prereq.every((p) => student.completed.includes(p))) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // 3. Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    // 4. Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    // Success
    setRegistered([...registered, course]);
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c,
      ),
    );
    setMessage({ text: `${code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(
      courses.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c,
      ),
    );
    setMessage({ text: `${code} dropped.`, type: "success" });
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-blue-900">Course Registration</h1>

      {message && (
        <div
          className={`rounded p-3 font-medium ${
            message.type === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-3">Code</th>
              <th className="p-3">Name</th>
              <th className="p-3">Credits</th>
              <th className="p-3">Prerequisite</th>
              <th className="p-3">Seats</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>
      </div>

      <RegisteredList registered={registered} onDrop={handleDrop} />
    </div>
  );
}
