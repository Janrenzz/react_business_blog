import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import BlogCard from "../components/BlogCard";
import BusinessCard from "../components/BusinessCard";
import blogs from "../data/blogs.json";
import businesses from "../data/businesses.json";

function Home() {
  const featuredStories = blogs.filter((blog) => blog.featured).slice(0, 2);
  const featuredBusinesses = businesses.filter((business) => business.featured);
  const moreBusinesses = businesses.filter((business) => !business.featured);

  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 via-blue-600 to-violet-700 text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-100">
            <Sparkles size={14} />
            Top Business Insights
          </p>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
            Discover Industry Leaders
            <br />
            & Market Trends
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            Explore in-depth analysis of Fortune 500 companies, emerging
            startups, and the strategies driving global business success.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition hover:shadow-lg"
            >
              Read Articles <ArrowRight size={16} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-blue-600"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-8 flex items-center gap-2">
          <span className="text-amber-500">◉</span>
          <h2 className="text-3xl font-bold text-slate-900">Featured Stories</h2>
        </div>

        <div className="space-y-6">
          {featuredStories.map((blog) => (
            <BlogCard key={blog.id} blog={blog} featured />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-slate-900">Featured Businesses</h2>
          <p className="mt-3 text-slate-500">
            Leading companies shaping industries and driving innovation across sectors.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredBusinesses.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            View All Businesses →
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-slate-900">More Top Performers</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {moreBusinesses.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-purple-700 text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center lg:px-8">
          <h2 className="text-4xl font-extrabold">Stay Ahead of the Curve</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-violet-100">
            Get weekly insights on market trends, business strategies, and
            industry analysis delivered to your inbox.
          </p>
          <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-blue-600 transition hover:shadow-lg">
            Subscribe Now <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;