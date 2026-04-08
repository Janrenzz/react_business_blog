import { Building2, DollarSign, MapPin, Users } from "lucide-react";

function BusinessCard({ business }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <img
        src={business.image}
        alt={business.name}
        className="h-52 w-full object-cover"
      />

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            {business.category}
          </span>
          {business.featured && (
            <span className="text-xs font-semibold text-amber-500">
              ★ Featured
            </span>
          )}
        </div>

        <h3 className="mb-2 text-xl font-bold text-slate-900">
          {business.name}
        </h3>

        <p className="mb-4 text-sm leading-6 text-slate-600">
          {business.description}
        </p>

        <div className="grid grid-cols-2 gap-3 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <DollarSign size={15} className="text-emerald-500" />
            <span>{business.revenue}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={15} className="text-blue-500" />
            <span>{business.employees}</span>
          </div>
          <div className="col-span-2 flex items-center gap-2">
            <MapPin size={15} className="text-pink-500" />
            <span>{business.location}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default BusinessCard;