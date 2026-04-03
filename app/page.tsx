import Link from "next/link";
import { CheckCircle, Briefcase, Users, DollarSign, ArrowRight, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="font-bold text-gray-900 text-lg">Fractional CFO Board</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/jobs" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Browse Jobs</Link>
            <Link href="/experts" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Find Experts</Link>
            <Link href="/auth/sign-in" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Sign In</Link>
            <Link href="/auth/sign-up" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              Post a Job
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4" />
            The #1 job board for fractional finance leaders
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Hire a{" "}
            <span className="text-blue-600">Fractional CFO</span>{" "}
            without the $200K price tag
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Post a job. Get applications from vetted fractional CFOs with 10+ years experience.
            Top-tier finance leadership at 20% of the cost.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/sign-up"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 justify-center"
            >
              Post a Job — $199
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/experts"
              className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Browse CFO Profiles
            </Link>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            30-day listing · Unlimited applications · Cancel anytime
          </p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-8 bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-center gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900">500+</div>
            <div className="text-sm text-gray-500">Fractional CFOs</div>
          </div>
          <div className="hidden sm:block w-px h-8 bg-gray-200"></div>
          <div>
            <div className="text-2xl font-bold text-gray-900">$150–$500/hr</div>
            <div className="text-sm text-gray-500">Average Rate Range</div>
          </div>
          <div className="hidden sm:block w-px h-8 bg-gray-200"></div>
          <div>
            <div className="text-2xl font-bold text-gray-900">48hrs</div>
            <div className="text-sm text-gray-500">Avg First Application</div>
          </div>
          <div className="hidden sm:block w-px h-8 bg-gray-200"></div>
          <div>
            <div className="text-2xl font-bold text-gray-900">$199</div>
            <div className="text-sm text-gray-500">Flat Fee to Post</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 text-lg">Hire a fractional CFO in 3 steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                icon: <Briefcase className="w-6 h-6" />,
                title: "Post Your Job",
                desc: "Describe your finance needs — fundraising support, FP&A, unit economics, runway planning. Pay $199 flat fee. Your job goes live in minutes.",
              },
              {
                step: "2",
                icon: <Users className="w-6 h-6" />,
                title: "Review Applications",
                desc: "Fractional CFOs with 10+ years experience apply directly. Review portfolios, case studies, hourly rates. No recruiters. No middlemen.",
              },
              {
                step: "3",
                icon: <DollarSign className="w-6 h-6" />,
                title: "Hire & Get Results",
                desc: "Start part-time. 10-30 hours/week at $150-500/hr. Full-time CFO expertise at a fraction of the cost.",
              },
            ].map((item) => (
              <div key={item.step} className="relative p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-6">
                  {item.icon}
                </div>
                <div className="absolute top-8 right-8 text-4xl font-bold text-gray-100">{item.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Employers vs CFOs */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">For Startups & SMBs</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Stop overpaying for finance leadership</h3>
            <ul className="space-y-4">
              {[
                "Can't afford a $200K full-time CFO",
                "Need fundraising support or investor deck review",
                "Want FP&A and unit economics help",
                "Scaling from $1M to $10M ARR and need a real finance partner",
                "Board asking for better financial reporting",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/auth/sign-up"
              className="mt-8 block text-center bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Post a Job — $199
            </Link>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="text-sm font-semibold text-indigo-600 mb-2 uppercase tracking-wide">For Fractional CFOs</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Find your next fractional client</h3>
            <ul className="space-y-4">
              {[
                "Dedicated platform just for fractional finance leaders",
                "Quality clients who understand fractional models",
                "Set your hourly rate and availability upfront",
                "Showcase certifications (CPA, CMA, MBA) and case studies",
                "No bidding wars — clients come to you",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/auth/sign-up"
              className="mt-8 block text-center bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
            >
              Create Expert Profile — Free
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-600 text-lg mb-12">No subscriptions required. Pay per listing.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Single Listing",
                price: "$199",
                period: "per listing",
                features: ["30-day active listing", "Unlimited applications", "Direct contact info", "Email notifications"],
                cta: "Post a Job",
                highlighted: false,
              },
              {
                name: "Unlimited",
                price: "$349",
                period: "per month",
                features: ["Unlimited listings", "Featured placement", "Priority support", "Dashboard analytics", "Applicant tracking"],
                cta: "Best for Agencies",
                highlighted: true,
              },
              {
                name: "Expert Profile",
                price: "Free",
                period: "forever",
                features: ["Public profile", "Skills + certifications", "Case studies", "Portfolio links", "Apply to jobs"],
                cta: "Create Profile",
                highlighted: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`p-8 rounded-2xl border ${
                  plan.highlighted
                    ? "border-blue-600 bg-blue-600 text-white shadow-lg scale-105"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className={`text-sm font-semibold mb-2 ${plan.highlighted ? "text-blue-200" : "text-gray-500"}`}>
                  {plan.name}
                </div>
                <div className={`text-4xl font-bold mb-1 ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                  {plan.price}
                </div>
                <div className={`text-sm mb-6 ${plan.highlighted ? "text-blue-200" : "text-gray-500"}`}>
                  {plan.period}
                </div>
                <ul className="space-y-3 mb-8 text-left">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className={`w-4 h-4 shrink-0 ${plan.highlighted ? "text-blue-200" : "text-green-500"}`} />
                      <span className={`text-sm ${plan.highlighted ? "text-blue-100" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/sign-up"
                  className={`block text-center py-3 rounded-xl font-semibold transition-colors ${
                    plan.highlighted
                      ? "bg-white text-blue-600 hover:bg-blue-50"
                      : "bg-gray-900 text-white hover:bg-gray-800"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: "What is a fractional CFO?",
                a: "A fractional CFO is an experienced finance executive who works part-time (10-30 hours/week) with your company. You get CFO-level expertise at 20-30% of the cost of a full-time hire.",
              },
              {
                q: "How much does a fractional CFO cost?",
                a: "Most fractional CFOs charge $150-$500 per hour depending on their experience, industry expertise, and scope of work. Many startups spend $3,000-$8,000/month for 20-40 hours of fractional CFO time.",
              },
              {
                q: "How long does my job listing stay active?",
                a: "Single listings stay active for 30 days. Monthly unlimited plans keep all listings active for as long as you're subscribed.",
              },
              {
                q: "Can fractional CFOs apply for free?",
                a: "Yes. Creating an expert profile and applying to jobs is completely free for CFOs. Employers pay to post jobs.",
              },
              {
                q: "What types of CFOs are on the platform?",
                a: "We specialize in finance leaders with 10+ years of experience, many holding CPA, CMA, or MBA credentials. Industries include SaaS, e-commerce, healthcare, professional services, and more.",
              },
              {
                q: "Is there a guarantee or refund policy?",
                a: "If your listing doesn't receive any applications within 14 days, we'll extend it by an additional 14 days for free. Refunds are handled case-by-case — contact support.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 bg-blue-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to find your fractional CFO?</h2>
          <p className="text-blue-200 text-lg mb-8">
            Post a job today. Get your first applications within 48 hours.
          </p>
          <Link
            href="/auth/sign-up"
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Post a Job — $199
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">C</span>
            </div>
            <span className="text-white font-semibold">Fractional CFO Board</span>
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="/jobs" className="hover:text-white transition-colors">Browse Jobs</Link>
            <Link href="/experts" className="hover:text-white transition-colors">Find Experts</Link>
            <Link href="/auth/sign-up" className="hover:text-white transition-colors">Post a Job</Link>
          </div>
          <div className="text-sm">© 2026 Fractional CFO Board. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
