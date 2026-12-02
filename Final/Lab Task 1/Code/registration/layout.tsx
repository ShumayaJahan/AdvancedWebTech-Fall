import Link from "next/link";

const links = [
  { href: "/registration", label: "Home" },
  { href: "/registration/courses", label: "Courses" },
  { href: "/registration/register", label: "Register" },
];

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-blue-900 text-white shadow">
        <div className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-3">
          <span className="text-lg font-bold">AIUB Registration</span>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded px-3 py-1 text-sm hover:bg-blue-700"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
      <main className="mx-auto max-w-5xl p-4">{children}</main>
    </div>
  );
}
