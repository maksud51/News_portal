import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import Loader from "../components/Loader";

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

export default function EditNews() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get(`/news/${id}`)
      .then((res) => {
        const { title, category, image, content } = res.data;
        setForm({ title, category, image, content });
      })
      .catch(() => {
        toast.error("Story not found");
        navigate("/dashboard");
      });
  }, [id, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put(`/news/${id}`, form);
      toast.success("Changes saved");
      navigate(`/news/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <Loader label="Loading story..." />;

  return (
    <div className="container-page max-w-2xl py-10">
      <p className="eyebrow">Editing</p>
      <h1 className="mt-1 text-3xl font-bold">Edit story</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label className="label">Headline</label>
          <input
            className="input"
            name="title"
            required
            value={form.title}
            onChange={handleChange}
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
            />
          </div>
        </div>

        <div>
          <label className="label">Story</label>
          <textarea
            className="input min-h-[220px] resize-y"
            name="content"
            required
            value={form.content}
            onChange={handleChange}
          />
        </div>

        <div className="flex gap-3">
          <button className="btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => navigate("/dashboard")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
