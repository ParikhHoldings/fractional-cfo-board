import Link from "next/link";
import { Users, Star, CheckCircle } from "lucide-react";

export default function ExpertsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="font-bold text-gray-900">Fractional CFO Board</span>
          </Link>
          <Link href="/auth/sign-up" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
            Create Expert Profile
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Fractional CFO Experts</h1>
          <p className="text-gray-600 mt-1">Browse experienced fractional finance leaders</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-indigo-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Expert Directory Coming Soon</h2>
          <p className="text-gray-600 mb-6 max-w-sm mx-auto">
            Are you a fractional CFO? Create your free profile and get discovered by startups and SMBs.
          </p>
          <Link
            href="/auth/sign-up"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
          >
            Create Your Profile — Free
          </Link>
        </div>

        <div className="mt-8 opacity-40 pointer-events-none">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Example profile</div>
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center shrink-0">
                <span className="text-indigo-700 font-bold text-lg">JD</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-semibold text-gray-900">Jane Doe, CPA</h3>
                  <CheckCircle className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-sm text-gray-500 mb-2">18 years experience · SaaS, E-commerce, Healthcare</p>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Former VP of Finance at two Series B companies. Specialized in fundraising prep, board reporting, and SaaS unit economics.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["SaaS Metrics", "Fundraising", "FP&A", "Board Reporting"].map(tag => (
                    <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-lg font-bold text-gray-900">$250/hr</div>
                <div className="text-xs text-gray-500">20 hrs/week available</div>
                <div className="flex items-center gap-1 mt-1 justify-end">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs text-gray-600">4.9</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
