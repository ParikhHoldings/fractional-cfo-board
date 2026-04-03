import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Briefcase, Users, BarChart3, Settings, Plus, ArrowRight } from "lucide-react";

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/auth/sign-in");
  }

  const user = await currentUser();
  const firstName = user?.firstName || "there";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="font-bold text-gray-900">Fractional CFO Board</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/jobs" className="text-gray-600 hover:text-gray-900 text-sm">Browse Jobs</Link>
            <Link href="/experts" className="text-gray-600 hover:text-gray-900 text-sm">Find Experts</Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Good morning, {firstName} 👋</h1>
          <p className="text-gray-600 mt-1">Here&apos;s your dashboard overview.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Post a Job", desc: "Hire a fractional CFO", icon: <Plus className="w-5 h-5" />, href: "/jobs/post", color: "bg-blue-600 text-white" },
            { label: "Browse Jobs", desc: "Find your next client", icon: <Briefcase className="w-5 h-5" />, href: "/jobs", color: "bg-white border border-gray-200" },
            { label: "Find Experts", desc: "Browse CFO profiles", icon: <Users className="w-5 h-5" />, href: "/experts", color: "bg-white border border-gray-200" },
            { label: "My Profile", desc: "Update your profile", icon: <Settings className="w-5 h-5" />, href: "/experts/profile", color: "bg-white border border-gray-200" },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={`p-5 rounded-xl flex items-start gap-4 hover:shadow-md transition-shadow ${action.color}`}
            >
              <div className={`mt-0.5 ${action.color.includes("blue") ? "text-white" : "text-blue-600"}`}>
                {action.icon}
              </div>
              <div>
                <div className={`font-semibold text-sm ${action.color.includes("blue") ? "text-white" : "text-gray-900"}`}>
                  {action.label}
                </div>
                <div className={`text-xs mt-0.5 ${action.color.includes("blue") ? "text-blue-200" : "text-gray-500"}`}>
                  {action.desc}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Active Listings", value: "0", icon: <Briefcase className="w-5 h-5 text-blue-600" /> },
            { label: "Applications Received", value: "0", icon: <Users className="w-5 h-5 text-green-600" /> },
            { label: "Profile Views", value: "0", icon: <BarChart3 className="w-5 h-5 text-purple-600" /> },
          ].map((stat) => (
            <div key={stat.label} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">{stat.label}</span>
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-400 mt-1">This month</div>
            </div>
          ))}
        </div>

        <div className="bg-blue-600 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-2">Ready to hire a fractional CFO?</h2>
          <p className="text-blue-200 text-sm mb-6">Post your first job and get applications within 48 hours.</p>
          <Link
            href="/jobs/post"
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
          >
            Post a Job — $199
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}
