import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";

const categories = [
  "General",
  "Technology",
  "Sports",
  "Business",
  "Science",
  "Health",
  "Entertainment",
  "Environment",
];

export default function CreateNews() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    category: "General",
    image: "",
    content: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/news", form);
      toast.success("Story published!");
      navigate(`/news/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not publish");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page max-w-2xl py-10">
      <p className="eyebrow">New story</p>
      <h1 className="mt-1 text-3xl font-bold">Write a story</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label className="label">Headline</label>
          <input
            className="input"
            name="title"
            required
            value={form.title}
            onChange={handleChange}
            placeholder="A clear, specific headline"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label">Category</label>
            <select
              className="input"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Image URL</label>
            <input
              className="input"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>
        </div>

        {form.image && (
          <img
            src={form.image}
            alt="preview"
            className="max-h-56 w-full rounded-md border border-line object-cover"
            onError={(e) => (e.currentTarget.style.display = "none")}
            onLoad={(e) => (e.currentTarget.style.display = "block")}
          />
        )}

        <div>
          <label className="label">Story</label>
          <textarea
            className="input min-h-[220px] resize-y"
            name="content"
            required
            value={form.content}
            onChange={handleChange}
            placeholder="Write your story here..."
          />
        </div>

        <button className="btn-primary" disabled={loading}>
          {loading ? "Publishing..." : "Publish story"}
        </button>
      </form>
    </div>
  );
}
