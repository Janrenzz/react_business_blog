import { Mail, MapPin, Phone, Send } from "lucide-react";

function Contact() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 via-blue-600 to-violet-700 text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center lg:px-8">
          <Mail className="mx-auto mb-5 h-14 w-14 text-blue-100" />
          <h1 className="text-4xl font-extrabold md:text-6xl">Get in Touch</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Have a question or want to collaborate? The team would love to hear
            from you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="mb-8 text-2xl font-bold text-slate-900">
              Contact Information
            </h2>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Email</h3>
                  <p className="mt-1 text-slate-600">hello@businessblog.com</p>
                  <p className="text-slate-600">support@businessblog.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Phone</h3>
                  <p className="mt-1 text-slate-600">+1 (555) 123-4567</p>
                  <p className="text-slate-600">Mon-Fri 9am-6pm EST</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Office</h3>
                  <p className="mt-1 text-slate-600">123 Business Ave</p>
                  <p className="text-slate-600">New York, NY 10001</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="mb-8 text-4xl font-bold text-slate-900">
              Send us a Message
            </h2>

            <form className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-400 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-400 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Subject *
                </label>
                <select className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-400 focus:bg-white">
                  <option>Select a topic...</option>
                  <option>General Inquiry</option>
                  <option>Business Partnership</option>
                  <option>Press & Media</option>
                  <option>Technical Support</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Message *
                </label>
                <textarea
                  rows="7"
                  placeholder="Tell us how we can help you..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-400 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700"
              >
                Send Message <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 rounded-3xl bg-blue-100/70 px-6 py-24 text-center">
          <MapPin className="mx-auto h-12 w-12 text-blue-600" />
          <p className="mt-4 text-2xl font-medium text-slate-900">
            123 Business Ave, New York, NY
          </p>
          <p className="mt-2 text-slate-500">Interactive map would be here</p>
        </div>
      </section>
    </div>
  );
}

export default Contact;