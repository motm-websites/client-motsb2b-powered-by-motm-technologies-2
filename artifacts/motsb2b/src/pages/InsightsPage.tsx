import { Helmet } from "react-helmet-async";
import { posts } from "@/data/posts";
import { Link } from "wouter";
import { FallbackPanel } from "@/components/ui/FallbackPanel";

export default function InsightsPage() {
  return (
    <div className="w-full bg-slate-50 min-h-screen">
      <Helmet>
        <title>Insights & Strategy | MOTSB2B</title>
        <meta name="description" content="Commercial strategy, lead generation insights, and pipeline tactics for Indian B2B manufacturing and engineering companies." />
      </Helmet>

      {/* Hero */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-6 max-w-4xl text-center">
          <span className="eyebrow text-gradient block mb-4">Commercial Strategy</span>
          <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 leading-tight">
            Pipeline Insights
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-sans leading-relaxed max-w-3xl mx-auto">
            Tactical frameworks, execution playbooks, and strategic analysis for B2B industrial growth.
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <Link key={i} href={`/insights/${post.slug}`} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col h-full cursor-pointer">
                <div className="h-48 w-full relative overflow-hidden bg-slate-100">
                  <FallbackPanel src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 bg-gradient-to-r from-cyan-50 to-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-md">
                      {post.category}
                    </span>
                    <post.icon className="w-6 h-6 text-slate-300 group-hover:text-blue-500 transition-colors" />
                  </div>

                  <h3 className="text-2xl font-display font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors line-clamp-3 leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-slate-600 font-sans text-base mb-8 flex-grow leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-slate-900 font-subheading font-bold text-sm">Read Article</span>
                      <span className="text-blue-600 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all font-bold">→</span>
                    </div>
                    <div className="flex flex-col items-end text-right">
                      <span className="text-slate-400 text-xs font-sans font-medium">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span className="text-slate-400 text-xs font-mono">{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
