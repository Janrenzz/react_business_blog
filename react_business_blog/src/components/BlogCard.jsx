import { CalendarDays, Clock3, User } from "lucide-react";

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US");
}

function BlogCard({ blog, featured = false }) {
  if (featured) {
    return (
      <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-lg lg:grid-cols-[1.1fr_1fr]">
        <img
          src={blog.image}
          alt={blog.title}
          className="h-72 w-full object-cover lg:h-full"
        />

        <div className="flex flex-col justify-between p-6 lg:p-8">
          <div>
            <div className="mb-4 flex items-center gap-3 text-xs text-slate-400">
              <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-600">
                {blog.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock3 size={14} />
                {blog.readTime}
              </span>
            </div>

            <h3 className="mb-3 text-3xl font-bold leading-tight text-slate-900">
              {blog.title}
            </h3>

            <p className="text-base leading-7 text-slate-600">{blog.excerpt}</p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                {blog.author.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{blog.author}</p>
                <p className="text-xs text-slate-500">{blog.authorRole}</p>
              </div>
            </div>

            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
              Read More →
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <img
        src={blog.image}
        alt={blog.title}
        className="h-52 w-full object-cover"
      />

      <div className="p-5">
        <div className="mb-3 flex items-center gap-3 text-xs text-slate-400">
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600">
            {blog.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock3 size={13} />
            {blog.readTime}
          </span>
        </div>

        <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-snug text-slate-900">
          {blog.title}
        </h3>

        <p className="mb-4 line-clamp-3 text-sm leading-6 text-slate-600">
          {blog.excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1">
            <User size={14} />
            {blog.author}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={14} />
            {formatDate(blog.date)}
          </span>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;