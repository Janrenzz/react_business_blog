import { Link } from "react-router-dom";
import { ArrowUp, Mail, MapPin, Phone, PenLine } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#07152f] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="mb-5 flex items-center gap-2">
              <PenLine className="h-6 w-6 text-blue-400" />
              <span className="text-3xl font-extrabold">BusinessBlog</span>
            </div>
            <p className="max-w-sm text-lg leading-8 text-slate-300">
              Your premier source for business insights, industry trends, and
              corporate innovation stories. Stay ahead with expert analysis and
              in-depth reporting.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-2xl font-bold text-blue-400">Quick Links</h3>
            <ul className="space-y-4 text-lg text-slate-300">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-2xl font-bold text-blue-400">Contact</h3>
            <ul className="space-y-5 text-lg text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-pink-400" />
                <span>
                  123 Business Ave
                  <br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-pink-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-pink-400" />
                <span>hello@businessblog.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 md:flex-row md:items-center">
          <p>© 2026 BusinessBlog. All rights reserved.</p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full text-slate-300 hover:text-white"
          >
            Back to top
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <ArrowUp size={16} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;