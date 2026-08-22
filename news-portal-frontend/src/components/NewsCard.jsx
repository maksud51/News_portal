import { Link } from "react-router-dom";

const FALLBACK =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800";

export function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function NewsCard({ item }) {
  return (
    <Link
      to={`/news/${item._id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:shadow-md"
    >
      <div className="aspect-[16/10] overflow-hidden bg-surface">
        <img
          src={item.image || FALLBACK}
          alt={item.title}
          loading="lazy"
          onError={(e) => (e.currentTarget.src = FALLBACK)}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="eyebrow">{item.category || "General"}</span>
        <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug group-hover:text-brand">
          {item.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-ink/60">{item.content}</p>
        <div className="mt-4 flex items-center gap-2 text-xs text-ink/50">
          <span>{item.author?.name || "Staff"}</span>
          <span>•</span>
          <span>{formatDate(item.createdAt)}</span>
        </div>
      </div>
    </Link>
  );
}
