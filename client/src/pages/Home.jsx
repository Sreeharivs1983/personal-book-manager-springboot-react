import { Link } from "react-router-dom";

import {
  ArrowRight,
  BookOpen,
  Search,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Secure Authentication",
      description:
        "Protect your personal library with secure JWT authentication.",
    },
    {
      icon: BookOpen,
      title: "Book Management",
      description:
        "Add, edit, organize and track your favorite books.",
    },
    {
      icon: Search,
      title: "Powerful Search",
      description:
        "Find books by title, author, reading status and tags.",
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-6 py-24">

        <div className="mx-auto max-w-4xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Your digital bookshelf
          </span>

          <h1 className="mt-8 text-5xl font-bold tracking-tight md:text-7xl">
            Manage your personal
            <span className="block text-blue-600">
              library beautifully.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            Organize your books, track your reading journey
            and manage your entire collection in one place.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link to="/register" className="btn-primary">
              Get Started <ArrowRight size={18} />
            </Link>

            <Link to="/dashboard" className="btn-secondary">
              View Dashboard
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-600">
            {[
              "Secure Login",
              "Book Tracking",
              "Reading Statistics",
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-2"
              >
                <CheckCircle2
                  size={18}
                  className="text-green-600"
                />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">

        <h2 className="mb-10 text-center text-3xl font-bold">
          Everything you need to manage your books
        </h2>

        <div className="grid gap-6 md:grid-cols-3">

          {features.map(
            ({ icon: Icon, title, description }) => (
              <div key={title} className="card">
                <div className="mb-5 inline-flex rounded-xl bg-blue-100 p-3 text-blue-600">
                  <Icon size={26} />
                </div>

                <h3 className="mb-3 text-xl font-bold">
                  {title}
                </h3>

                <p className="leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            )
          )}

        </div>
      </section>
    </div>
  );
}