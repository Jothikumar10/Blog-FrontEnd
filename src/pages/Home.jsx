
import { useEffect, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";

import Hero from "../components/Hero";
import BlogCard from "../components/BlogCard";
import { getAllBlogs } from "../api/blogService";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load blogs from MySQL through backend API
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllBlogs();

        const blogData = Array.isArray(response)
          ? response
          : response.blogs || [];

        setBlogs(blogData);
      } catch (err) {
        console.error("Error fetching blogs:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load blog posts. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Search blogs by title, description or category
  const filteredBlogs = blogs.filter((blog) => {
    const searchValue = search.toLowerCase().trim();

    return (
      blog.title?.toLowerCase().includes(searchValue) ||
      blog.description?.toLowerCase().includes(searchValue) ||
      blog.category?.toLowerCase().includes(searchValue)
    );
  });

  return (
    <main className="overflow-hidden bg-[#FAF9F6]">

      {/* Hero Section */}
      <Hero />

      {/* Latest Blogs Section */}
      <section
        id="latest"
        className="scroll-mt-28 bg-white py-20"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">

          {/* Section Heading */}
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-orange-500">
                Our Journal
              </span>

              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Latest Stories
              </h2>

              <p className="mt-3 text-gray-500">
                Explore our latest thoughts and articles.
              </p>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-3 transition focus-within:border-orange-500">
              <Search size={18} className="text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-48 bg-transparent text-sm outline-none"
              />
            </div>

          </div>

          {/* Loading State */}
          {loading ? (
            <div className="py-20 text-center">
              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />

              <p className="text-gray-500">
                Loading latest stories...
              </p>
            </div>

          ) : error ? (

            /* Error State */
            <div className="py-20 text-center">
              <h3 className="text-xl font-bold text-red-500">
                Something went wrong
              </h3>

              <p className="mt-2 text-gray-500">
                {error}
              </p>
            </div>

          ) : filteredBlogs.length > 0 ? (

            /* Blog Cards */
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                />
              ))}
            </div>

          ) : (

            /* Empty State */
            <div className="py-20 text-center">
              <Search
                size={40}
                className="mx-auto mb-4 text-gray-300"
              />

              <h3 className="text-xl font-bold">
                {blogs.length === 0
                  ? "No blogs published yet"
                  : "No blogs found"}
              </h3>

              <p className="mt-2 text-gray-500">
                {blogs.length === 0
                  ? "Be the first to share your story with BlogSphere."
                  : "Try searching with another keyword."}
              </p>

              {blogs.length === 0 && (
                <Link
                  to="/create"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
                >
                  Create your first blog
                  <ArrowRight size={18} />
                </Link>
              )}
            </div>
          )}

        </div>
      </section>

    </main>
  );
};

export default Home;
