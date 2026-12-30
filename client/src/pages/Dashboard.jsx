import { useEffect, useMemo, useState } from "react";
import { BookOpen, Search } from "lucide-react";

import api from "../services/api";
import BookForm from "../components/BookForm";
import BookCard from "../components/BookCard";
import StatsCard from "../components/StatsCard";

export default function Dashboard() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterTag, setFilterTag] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchBooks() {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/books");
      setBooks(response.data.books || []);

    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load books"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  const availableTags = useMemo(
    () => [...new Set(
      books.flatMap((book) => book.tags || [])
    )].sort(),
    [books]
  );

  const filteredBooks = books.filter((book) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);

    const matchesStatus =
      filterStatus === "All" ||
      book.status === filterStatus;

    const matchesTag =
      filterTag === "All" ||
      !availableTags.includes(filterTag) ||
      book.tags?.includes(filterTag);

    return matchesSearch && matchesStatus && matchesTag;
  });

  const stats = [
    {
      title: "Total Books",
      count: books.length,
      color: "bg-blue-600",
    },
    {
      title: "Reading",
      count: books.filter(
        (book) => book.status === "Reading"
      ).length,
      color: "bg-indigo-600",
    },
    {
      title: "Completed",
      count: books.filter(
        (book) => book.status === "Completed"
      ).length,
      color: "bg-green-600",
    },
    {
      title: "Want to Read",
      count: books.filter(
        (book) => book.status === "Want to Read"
      ).length,
      color: "bg-amber-500",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      <div className="mb-9">
        <h1 className="text-4xl font-bold">
          My Library
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your books and track your reading journey.
        </p>
      </div>

      <div className="mb-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}

      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[320px_1fr]">

        <BookForm onBookAdded={fetchBooks} />

        <section>

          <div className="mb-6">

            <h2 className="mb-4 text-2xl font-bold">
              Your Books
            </h2>

            <div className="grid gap-3 md:grid-cols-3">

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  className="input pl-10"
                  placeholder="Search books..."
                  aria-label="Search books"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="input"
                aria-label="Filter by status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option>Want to Read</option>
                <option>Reading</option>
                <option>Completed</option>
              </select>

              <select
                className="input"
                aria-label="Filter by tag"
                value={
                  availableTags.includes(filterTag)
                    ? filterTag
                    : "All"
                }
                onChange={(e) => setFilterTag(e.target.value)}
              >
                <option value="All">All Tags</option>

                {availableTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}

              </select>
            </div>
          </div>

          {loading ? (
            <div className="card py-16 text-center text-slate-500">
              Loading books...
            </div>

          ) : error ? (
            <div className="card text-center">
              <p className="mb-4 text-red-600">
                {error}
              </p>

              <button
                onClick={fetchBooks}
                className="btn-primary"
              >
                Try Again
              </button>
            </div>

          ) : filteredBooks.length === 0 ? (
            <div className="card py-16 text-center">

              <BookOpen
                size={48}
                className="mx-auto mb-4 text-slate-300"
              />

              <h3 className="text-xl font-bold">
                No Books Found
              </h3>

              <p className="mt-2 text-slate-500">
                {books.length === 0
                  ? "Add your first book to get started."
                  : "Try changing your search or filters."}
              </p>

            </div>

          ) : (
            <div className="grid gap-5 xl:grid-cols-2">

              {filteredBooks.map((book) => (
                <BookCard
                  key={book._id}
                  book={book}
                  onBookUpdated={fetchBooks}
                />
              ))}

            </div>
          )}

        </section>
      </div>
    </div>
  );
}