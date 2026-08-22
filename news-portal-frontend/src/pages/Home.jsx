import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import NewsCard, { formatDate } from "../components/NewsCard";
import Loader from "../components/Loader";

const FALLBACK =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200";

const categories = [
  "Technology",
  "Sports",
  "Business",
  "Science",
  "Health",
  "Entertainment",
];

export default function Home() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/news/top")
      .then((res) => setNews(res.data))
      .catch(() => setError("Couldn't load stories. Is the API running?"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading top stories..." />;

  const [lead, ...rest] = news;

  return (
    <div className="pb-4">
      {/* SECTION 1 — Hero / lead story */}
      <section className="border-b border-line bg-surface">
        <div className="container-page py-10">
          <p className="eyebrow mb-4">The front page</p>
          {lead ? (
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <Link to={`/news/${lead._id}`} className="group block overflow-hidden rounded-lg">
                <img
                  src={lead.image || FALLBACK}
                  alt={lead.title}
                  onError={(e) => (e.currentTarget.src = FALLBACK)}
                  className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </Link>
              <div>
                <span className="eyebrow">{lead.category}</span>
                <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
                  <Link to={`/news/${lead._id}`} className="hover:text-brand">
                    {lead.title}
                  </Link>
                </h1>
                <p className="mt-4 line-clamp-3 text-ink/70">{lead.content}</p>
                <div className="mt-4 text-sm text-ink/50">
                  {lead.author?.name || "Staff"} · {formatDate(lead.createdAt)}
                </div>
                <Link to={`/news/${lead._id}`} className="btn-primary mt-6">
                  Read the full story
                </Link>
              </div>
            </div>
          ) : (
            <p className="text-ink/60">
              No stories yet. {error || "Be the first to publish one!"}
            </p>
          )}
        </div>
      </section>

      {/* SECTION 2 — Top stories (top 6 from API) */}
      {rest.length > 0 && (
        <section className="container-page py-12">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-2xl font-bold">Top stories</h2>
            <Link to="/news" className="text-sm font-semibold text-brand hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <NewsCard key={item._id} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3 — Browse by category */}
      <section className="border-y border-line bg-surface">
        <div className="container-page py-12">
          <h2 className="mb-6 text-2xl font-bold">Browse by section</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((c) => (
              <Link
                key={c}
                to={`/news?category=${encodeURIComponent(c)}`}
                className="rounded-full border border-line bg-white px-5 py-2 text-sm font-medium transition hover:border-brand hover:text-brand"
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Write CTA */}
      <section className="container-page py-16">
        <div className="rounded-xl bg-ink px-6 py-12 text-center text-white sm:px-12">
          <h2 className="font-display text-3xl font-bold text-white">
            Have a story to tell?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Join The Daily Ledger and publish your own news. Reporting is open to
            everyone — sign up and share what matters.
          </p>
          <Link to="/register" className="btn mt-6 bg-brand text-white hover:bg-brand-dark">
            Start writing today
          </Link>
        </div>
      </section>
    </div>
  );
}
