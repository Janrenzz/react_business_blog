import { useMemo, useState } from "react";
import { BookOpen, FileX2 } from "lucide-react";
import SearchBar from "../components/SearchBar";
import BlogCard from "../components/BlogCard";
import blogs from "../data/blogs.json";

function Blog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(blogs.map((blog) => blog.category)),
  ];

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All" || blog.category === activeCategory;

      const term = searchTerm.trim().toLowerCase();

      const matchesSearch =
        term === "" ||
        blog.title.toLowerCase().includes(term) ||
        blog.author.toLowerCase().includes(term) ||
        blog.category.toLowerCase().includes(term) ||
        blog.excerpt.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, activeCategory]);

  const clearFilters = () => {
    setSearchTerm("");
    setActiveCategory("All");
  };

  return (
    <div>
      <section className="border-b border-slate-200 bg-[#f7f7f8]">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-16">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
            <BookOpen size={15} />
            Business Insights
          </p>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
            Latest Articles & Analysis
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Explore the collection of in-depth business articles, market
            analysis, and industry trends from leading experts.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          totalResults={filteredBlogs.length}
        />

        {filteredBlogs.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <FileX2 size={30} />
            </div>
            <h2 className="mt-6 text-4xl font-bold text-slate-900">
              No blogs found
            </h2>
            <p className="mt-3 text-lg text-slate-500">
              We couldn't find any articles matching "{searchTerm}".
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-8 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default Blog;