import { useState } from "react";
import { BookOpen, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import api from "../services/api";

const statusColors = {
  "Want to Read": "bg-amber-100 text-amber-700",
  Reading: "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
};

export default function BookCard({ book, onBookUpdated }) {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: book.title,
    author: book.author,
    tags: book.tags?.join(", ") || "",
    status: book.status,
  });

  function startEditing() {
    setForm({
      title: book.title,
      author: book.author,
      tags: book.tags?.join(", ") || "",
      status: book.status,
    });

    setEditing(true);
  }

  function handleChange(e) {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleUpdate(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await api.put(`/books/${book._id}`, {
        ...form,
        title: form.title.trim(),
        author: form.author.trim(),
        tags: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      });

      toast.success("Book updated successfully");
      setEditing(false);
      onBookUpdated();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Update failed"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this book?")) return;

    setLoading(true);

    try {
      await api.delete(`/books/${book._id}`);
      toast.success("Book deleted successfully");
      onBookUpdated();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Delete failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">

      {editing ? (
        <form onSubmit={handleUpdate} className="space-y-4">

          <input
            name="title"
            aria-label="Book title"
            className="input"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            name="author"
            aria-label="Author"
            className="input"
            value={form.author}
            onChange={handleChange}
            required
          />

          <input
            name="tags"
            aria-label="Tags"
            className="input"
            value={form.tags}
            onChange={handleChange}
          />

          <select
            name="status"
            aria-label="Reading status"
            className="input"
            value={form.status}
            onChange={handleChange}
          >
            <option>Want to Read</option>
            <option>Reading</option>
            <option>Completed</option>
          </select>

          <div className="flex gap-3">

            <button
              disabled={loading}
              className="btn-primary flex-1"
            >
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => setEditing(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>

          </div>
        </form>

      ) : (
        <>
          <div className="mb-5 flex items-start justify-between gap-3">

            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <BookOpen size={24} />
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                statusColors[book.status] ||
                "bg-slate-100 text-slate-700"
              }`}
            >
              {book.status}
            </span>

          </div>

          <h3 className="break-words text-xl font-bold">
            {book.title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            by {book.author}
          </p>

          <div className="my-5 flex flex-wrap gap-2">

            {book.tags?.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
              >
                {tag}
              </span>
            ))}

          </div>

          <div className="flex gap-3 border-t border-slate-100 pt-4">

            <button
              disabled={loading}
              onClick={startEditing}
              className="btn-secondary flex-1"
            >
              <Pencil size={15} />
              Edit
            </button>

            <button
              disabled={loading}
              onClick={handleDelete}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
            >
              <Trash2 size={15} />
              Delete
            </button>

          </div>
        </>
      )}
    </div>
  );
}