import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "../services/api";

const initialForm = {
  title: "",
  author: "",
  tags: "",
  status: "Want to Read",
};

export default function BookForm({ onBookAdded }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/books", {
        ...form,
        title: form.title.trim(),
        author: form.author.trim(),
        tags: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      });

      toast.success("Book added successfully");
      setForm(initialForm);
      onBookAdded();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to add book"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">

      <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
        <Plus className="text-blue-600" />
        Add New Book
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label htmlFor="book-title" className="label">
            Book title
          </label>

          <input
            id="book-title"
            name="title"
            className="input"
            placeholder="Enter book title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="book-author" className="label">
            Author
          </label>

          <input
            id="book-author"
            name="author"
            className="input"
            placeholder="Enter author name"
            value={form.author}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="book-tags" className="label">
            Tags
          </label>

          <input
            id="book-tags"
            name="tags"
            className="input"
            placeholder="Java, Fiction, Programming"
            value={form.tags}
            onChange={handleChange}
          />

          <p className="mt-1 text-xs text-slate-500">
            Separate tags using commas.
          </p>
        </div>

        <div>
          <label htmlFor="book-status" className="label">
            Reading status
          </label>

          <select
            id="book-status"
            name="status"
            className="input"
            value={form.status}
            onChange={handleChange}
          >
            <option>Want to Read</option>
            <option>Reading</option>
            <option>Completed</option>
          </select>
        </div>

        <button
          disabled={loading}
          className="btn-primary w-full"
        >
          <Plus size={18} />
          {loading ? "Adding..." : "Add Book"}
        </button>

      </form>
    </div>
  );
}