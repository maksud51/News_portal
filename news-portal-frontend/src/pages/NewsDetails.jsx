import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import api from "../api/axios";
import { formatDate } from "../components/NewsCard";
import Loader from "../components/Loader";

const FALLBACK =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200";

export default function NewsDetails() {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/news/${id}`)
      .then((res) => setNews(res.data))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader label="Opening story..." />;

  if (notFound || !news) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold">Story not found</h1>
        <p className="mt-2 text-ink/60">
          The article you're looking for may have been removed.
        </p>
        <Link to="/news" className="btn-primary mt-6">
          Back to all news
        </Link>
      </div>
    );
  }

  return (
    <article className="container-page max-w-3xl py-10">
      <Link to="/news" className="mb-6 inline-flex items-center gap-2 text-sm text-ink/60 hover:text-brand">
        <FiArrowLeft /> All news
      </Link>

      <span className="eyebrow">{news.category}</span>
      <h1 className="mt-3 font-display text-4xl font-bold leading-tight">
        {news.title}
      </h1>

      <div className="mt-4 flex items-center gap-3 border-b border-line pb-6 text-sm text-ink/60">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-brand/10 font-semibold text-brand">
          {news.author?.name?.[0]?.toUpperCase() || "S"}
        </div>
        <div>
          <p className="font-medium text-ink">{news.author?.name || "Staff writer"}</p>
          <p>{formatDate(news.createdAt)}</p>
        </div>
      </div>

      {news.image && (
        <img
          src={news.image}
          alt={news.title}
          onError={(e) => (e.currentTarget.src = FALLBACK)}
          className="mt-6 w-full rounded-lg object-cover"
        />
      )}

      <div className="prose mt-8 max-w-none whitespace-pre-line text-lg leading-relaxed text-ink/90">
        {news.content}
      </div>
    </article>
  );
}
