import Link from "next/link";
import { Briefcase, DollarSign, Clock, MapPin } from "lucide-react";

export default function JobsPage() {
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
            Post a Job
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Fractional CFO Jobs</h1>
            <p className="text-gray-600 mt-1">Browse open positions for fractional finance leaders</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Launching Soon</h2>
          <p className="text-gray-600 mb-6 max-w-sm mx-auto">
            Job listings are coming soon. Be the first to post a job and find top fractional CFO talent.
          </p>
          <Link
            href="/auth/sign-up"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Post a Job — $199
          </Link>
        </div>

        <div className="mt-8 opacity-40 pointer-events-none">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Example listing</div>
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Fractional CFO — Series A SaaS Startup</h3>
                <p className="text-sm text-gray-500 mb-3">TechCo Inc. · Posted 2 days ago</p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  We&apos;re a Series A SaaS company ($3M ARR) looking for a fractional CFO to help us prepare for Series B fundraising, build out our investor reporting, and improve unit economics tracking.
                </p>
                <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                  <div className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> $200-300/hr</div>
                  <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> 15-20 hrs/week</div>
                  <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Remote</div>
                </div>
              </div>
              <div className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium shrink-0">Apply</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
