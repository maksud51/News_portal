import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import api from "../api/axios";
import { useAuthStore } from "../store/authStore";
import { formatDate } from "../components/NewsCard";
import Loader from "../components/Loader";

export default function Dashboard() {
  const { user, setUser } = useAuthStore();
  const [tab, setTab] = useState("stories");

  const [myNews, setMyNews] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    bio: "",
    avatar: "",
    password: "",
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const loadMyNews = () => {
    setLoadingNews(true);
    api
      .get("/news/my")
      .then((res) => setMyNews(res.data))
      .catch(() => toast.error("Couldn't load your stories"))
      .finally(() => setLoadingNews(false));
  };

  useEffect(() => {
    loadMyNews();
    // hydrate bio/avatar from server
    api
      .get("/auth/me")
      .then((res) =>
        setProfile((p) => ({
          ...p,
          name: res.data.name,
          email: res.data.email,
          bio: res.data.bio || "",
          avatar: res.data.avatar || "",
        }))
      )
      .catch(() => {});
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this story permanently?")) return;
    try {
      await api.delete(`/news/${id}`);
      setMyNews((n) => n.filter((item) => item._id !== id));
      toast.success("Story deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  const handleProfileChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const payload = { ...profile };
      if (!payload.password) delete payload.password; // don't send empty pw
      const { data } = await api.put("/users/profile", payload);
      setUser({ _id: data._id, name: data.name, email: data.email });
      setProfile((p) => ({ ...p, password: "" }));
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="container-page py-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Your workspace</p>
          <h1 className="mt-1 text-3xl font-bold">
            Hi, {user?.name?.split(" ")[0] || "there"}
          </h1>
        </div>
        <Link to="/create" className="btn-primary">
          <FiPlus /> New story
        </Link>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex gap-6 border-b border-line">
        {[
          { id: "stories", label: "My stories" },
          { id: "profile", label: "Profile settings" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`-mb-px border-b-2 pb-3 text-sm font-semibold transition ${
              tab === t.id
                ? "border-brand text-brand"
                : "border-transparent text-ink/60 hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* MY STORIES */}
      {tab === "stories" && (
        <div className="mt-8">
          {loadingNews ? (
            <Loader label="Loading your stories..." />
          ) : myNews.length === 0 ? (
            <div className="rounded-lg border border-dashed border-line py-16 text-center">
              <p className="text-ink/60">You haven't published anything yet.</p>
              <Link to="/create" className="btn-primary mt-4">
                Write your first story
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-lg border border-line">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-ink/60">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Title</th>
                    <th className="hidden px-4 py-3 font-semibold sm:table-cell">Category</th>
                    <th className="hidden px-4 py-3 font-semibold md:table-cell">Published</th>
                    <th className="px-4 py-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myNews.map((item) => (
                    <tr key={item._id} className="border-t border-line">
                      <td className="px-4 py-3">
                        <Link to={`/news/${item._id}`} className="font-medium hover:text-brand">
                          {item.title}
                        </Link>
                      </td>
                      <td className="hidden px-4 py-3 text-ink/60 sm:table-cell">
                        {item.category}
                      </td>
                      <td className="hidden px-4 py-3 text-ink/60 md:table-cell">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Link
                            to={`/edit/${item._id}`}
                            className="rounded-md border border-line p-2 text-ink/70 hover:border-brand hover:text-brand"
                            title="Edit"
                          >
                            <FiEdit2 />
                          </Link>
                          <button
                            onClick={() => handleDelete(item._id)}
                            className="rounded-md border border-line p-2 text-ink/70 hover:border-brand hover:text-brand"
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* PROFILE */}
      {tab === "profile" && (
        <form onSubmit={handleProfileSave} className="mt-8 max-w-xl space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label">Name</label>
              <input
                className="input"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
              />
            </div>
            <div>
              <label className="label">Email</label>
              <input
                className="input"
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
              />
            </div>
          </div>
          <div>
            <label className="label">Avatar URL</label>
            <input
              className="input"
              name="avatar"
              value={profile.avatar}
              onChange={handleProfileChange}
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="label">Bio</label>
            <textarea
              className="input min-h-[100px] resize-y"
              name="bio"
              value={profile.bio}
              onChange={handleProfileChange}
              placeholder="A short bio..."
            />
          </div>
          <div>
            <label className="label">New password</label>
            <input
              className="input"
              type="password"
              name="password"
              value={profile.password}
              onChange={handleProfileChange}
              placeholder="Leave blank to keep current"
            />
          </div>
          <button className="btn-primary" disabled={savingProfile}>
            {savingProfile ? "Saving..." : "Save profile"}
          </button>
        </form>
      )}
    </div>
  );
}
