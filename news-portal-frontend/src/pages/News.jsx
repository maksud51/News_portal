import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import api from "../api/axios";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";

export default function News() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";

  const [data, setData] = useState({ news: [], page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);
    const params = { page, limit: 9 };
    if (search) params.search = search;
    if (category) params.category = category;

    api
      .get("/news", { params })
      .then((res) => setData(res.data))
      .catch(() => setData({ news: [], page: 1, pages: 1, total: 0 }))
      .finally(() => setLoading(false));
  }, [page, search, category]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const clearCategory = () => {
    setSearchParams({});
    setPage(1);
  };

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">All coverage</p>
          <h1 className="mt-1 text-3xl font-bold">
            {category ? `${category} news` : "Latest news"}
          </h1>
          {category && (
            <button onClick={clearCategory} className="mt-1 text-sm text-brand hover:underline">
              Clear filter ✕
            </button>
          )}
        </div>

        <form onSubmit={handleSearch} className="relative w-full sm:w-72">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            className="input pl-9"
            placeholder="Search headlines..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </form>
      </div>

      {loading ? (
        <Loader label="Fetching news..." />
      ) : data.news.length === 0 ? (
        <p className="py-20 text-center text-ink/60">
          No stories found. Try a different search or check back later.
        </p>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.news.map((item) => (
              <NewsCard key={item._id} item={item} />
            ))}
          </div>

          {/* Pagination */}
          {data.pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                className="btn-outline"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </button>
              <span className="px-3 text-sm text-ink/60">
                Page {data.page} of {data.pages}
              </span>
              <button
                className="btn-outline"
                disabled={page >= data.pages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
