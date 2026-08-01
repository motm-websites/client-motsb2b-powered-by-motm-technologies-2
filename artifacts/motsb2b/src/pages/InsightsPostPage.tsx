import { Helmet } from "react-helmet-async";
import { posts } from "@/data/posts";
import { Link, useRoute } from "wouter";
import { ArrowLeft } from "lucide-react";
import NotFound from "@/pages/not-found";
import { FallbackPanel } from "@/components/ui/FallbackPanel";

export default function InsightsPostPage() {
  const [match, params] = useRoute("/insights/:slug");
  
  if (!match || !params.slug) return <NotFound />;
  
  const post = posts.find(p => p.slug === params.slug);
  
  if (!post) return <NotFound />;

  // Generative content based on the slug to provide a complete article feeling
  const renderContent = () => {
    if (post.slug === "b2b-lead-generation-manufacturing-companies-india") {
      return (
        <>
          <p className="lead text-xl text-slate-600 font-sans leading-relaxed mb-8 border-l-4 border-blue-500 pl-6 py-2">
            Most manufacturing companies in India rely on referrals and trade shows for leads. Here's why that's a growth ceiling — and how to build a structured outbound engine that works.
          </p>
          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">The Referral Trap</h2>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            For decades, Indian manufacturing and industrial engineering firms have grown entirely on the back of owner networks, historical vendor relationships, and annual trade shows. While referrals offer high conversion rates, they are fundamentally unpredictable. You cannot forecast a referral, and you cannot scale a network linearly.
          </p>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            When capacity expands or macroeconomic conditions tighten, companies relying on passive inbound motion find themselves exposed. The machinery sits idle waiting for the phone to ring.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">Building the Outbound Engine</h2>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            Replacing a referral network requires shifting from passive order-taking to active pipeline generation. This is not simply a matter of hiring a junior sales rep to cold call from a purchased database. It requires structured infrastructure:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3 text-slate-700 font-sans">
            <li><strong>Data Integrity:</strong> Accessing accurate contact information for facility managers, procurement heads, and plant engineers.</li>
            <li><strong>Messaging Architecture:</strong> Moving away from generic company profiles toward specific operational pain points.</li>
            <li><strong>Omnichannel Cadence:</strong> Orchestrating phone, email, and LinkedIn touches over a 21-day cycle to ensure visibility.</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">The Execution Layer</h2>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            Execution is where most B2B outbound fails. It requires relentless consistency. A structured SDR (Sales Development Representative) motion ensures that your value proposition is placed in front of 50-100 target accounts daily. By separating the function of "finding the opportunity" from "closing the opportunity," senior sales leaders can focus entirely on technical negotiation and relationship building.
          </p>

          <div className="mt-16 bg-slate-50 p-8 rounded-xl border border-slate-200">
            <h3 className="text-xl font-display font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-slate-900 mb-2">How long does outbound take to generate ROI?</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Typically, initial qualified meetings occur within weeks 3-4, but due to industrial sales cycles, closed-won revenue usually lags by 3-6 months.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Does cold outreach work on technical buyers?</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Yes, provided the message is highly relevant to their operational challenges and bypasses generic marketing fluff.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Can we just buy an email list?</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Static lists decay rapidly. A modern engine requires continuous data scraping, verification, and enrichment to avoid domain reputation damage.</p>
              </div>
            </div>
          </div>
        </>
      );
    } else if (post.slug === "account-based-marketing-industrial-b2b-india") {
      return (
        <>
          <p className="lead text-xl text-slate-600 font-sans leading-relaxed mb-8 border-l-4 border-blue-500 pl-6 py-2">
            ABM isn't just for SaaS. Industrial and engineering companies using ABM to target high-value accounts are seeing faster deal cycles and better-fit customers.
          </p>
          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">Shifting from Volume to Value</h2>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            In industrial B2B, not all revenue is equal. Winning a contract with a tier-1 EPC firm or a major automotive OEM can fundamentally alter a manufacturer's trajectory. Yet, many companies approach these massive accounts with the same generic brochures and cold outreach they use for tier-3 accounts. Account-Based Marketing (ABM) flips the traditional funnel upside down.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">The Multi-Stakeholder Reality</h2>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            Complex industrial sales never involve a single buyer. A capital equipment purchase requires sign-off from:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3 text-slate-700 font-sans">
            <li><strong>Engineering:</strong> Evaluating technical specifications and integration.</li>
            <li><strong>Operations/Plant Heads:</strong> Analyzing uptime, throughput, and maintenance.</li>
            <li><strong>Procurement:</strong> Negotiating price, payment terms, and supply chain risk.</li>
            <li><strong>Finance:</strong> Assessing ROI and capital expenditure justification.</li>
          </ul>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            ABM addresses this by treating the target account as a "market of one." Marketing and sales orchestrate specific content for each stakeholder simultaneously, ensuring the entire buying committee is aligned.
          </p>

          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">Deploying ABM in Indian Manufacturing</h2>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            Execution in the Indian context requires a blend of digital precision and offline relationship building. It starts with deep account mapping—identifying the exact individuals within the target firm. Then, utilizing highly personalized outreach (direct mail, targeted LinkedIn campaigns, bespoke landing pages) to break through the noise.
          </p>

          <div className="mt-16 bg-slate-50 p-8 rounded-xl border border-slate-200">
            <h3 className="text-xl font-display font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-slate-900 mb-2">What is the minimum deal size for ABM?</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Given the resource intensity, ABM is typically reserved for accounts where the expected Lifetime Value (LTV) exceeds $50,000 USD (or equivalent INR).</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">How is ABM different from target account selling?</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Target account selling relies solely on the sales rep's effort. ABM integrates marketing resources to surround the account with personalized content across multiple channels.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Do we need specialized software?</h4>
                <p className="text-slate-600 text-sm leading-relaxed">While intent data platforms help, the core of ABM is strategy and personalization, which can be executed manually for a highly select list of tier-1 accounts.</p>
              </div>
            </div>
          </div>
        </>
      );
    } else {
      return (
        <>
          <p className="lead text-xl text-slate-600 font-sans leading-relaxed mb-8 border-l-4 border-blue-500 pl-6 py-2">
            Building an in-house SDR team takes 6-9 months and significant management overhead. When does outsourcing your SDR function make sense — and what should you watch out for?
          </p>
          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">The In-House Illusion</h2>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            The prevailing wisdom in B2B sales is that you must keep core functions in-house. But for industrial companies, building an internal Sales Development Representative (SDR) team is fraught with hidden costs. Between recruitment, training, tech stack procurement (CRM, dialers, data platforms), and management oversight, the true cost of an internal SDR is often 2-3x their base salary.
          </p>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            Furthermore, SDR tenure averages just 14 months. By the time a rep masters your technical product, they are asking for a promotion to Account Executive, leaving you to restart the hiring cycle.
          </p>
          
          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">The Outsourcing Advantage</h2>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            Partnering with a specialized pipeline generation firm solves the infrastructure problem immediately. An outsourced SDR partner brings:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-3 text-slate-700 font-sans">
            <li><strong>Instant Infrastructure:</strong> Pre-configured tech stacks, data platforms, and proven outreach playbooks.</li>
            <li><strong>Management Continuity:</strong> The agency handles QA, call coaching, and rep replacement without interrupting your pipeline flow.</li>
            <li><strong>Specialized Focus:</strong> The team does nothing but prospect, free from internal corporate distractions.</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-slate-900 mt-12 mb-4">What to Watch Out For</h2>
          <p className="text-slate-700 font-sans leading-relaxed mb-6">
            Not all outsourcing is equal. Generic lead-gen agencies often rely on outdated "spray and pray" tactics that damage your brand. When selecting a partner, demand industry specialization. A firm representing a precision machining company must understand tolerances and material specs; otherwise, they will alienate technical buyers.
          </p>

          <div className="mt-16 bg-slate-50 p-8 rounded-xl border border-slate-200">
            <h3 className="text-xl font-display font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Will outsourced reps sound like our company?</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Yes, premium partners operate transparently via your domain (e.g., name@yourcompany.com) and undergo extensive onboarding to match your brand voice.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">How is success measured?</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Success should be measured in Sales Qualified Appointments (SQAs) and pipeline value generated, never just dial volume or email open rates.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">What happens when a prospect shows interest?</h4>
                <p className="text-slate-600 text-sm leading-relaxed">The outsourced SDR qualifies the lead against your criteria and seamlessly books them onto your senior sales team's calendar for technical discovery.</p>
              </div>
            </div>
          </div>
        </>
      );
    }
  };

  return (
    <div className="w-full bg-white min-h-screen">
      <Helmet>
        <title>{post.title} | MOTSB2B Insights</title>
        <meta name="description" content={post.excerpt} />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": "${post.title}",
              "description": "${post.excerpt}",
              "datePublished": "${post.date}",
              "author": {
                "@type": "Organization",
                "name": "MOTSB2B"
              }
            }
          `}
        </script>
      </Helmet>

      {/* Post Header */}
      <section className="pt-24 pb-12 bg-slate-50 border-b border-slate-100">
        <div className="max-w-[800px] mx-auto px-6">
          <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-subheading font-bold text-slate-500 hover:text-blue-600 transition-colors mb-10">
            <ArrowLeft className="w-4 h-4" /> Back to Insights
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-gradient-to-r from-cyan-50 to-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-md">
              {post.category}
            </span>
            <span className="text-slate-500 text-sm font-sans">{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 text-sm font-mono">{post.readTime}</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 leading-tight">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Post Hero Image */}
      <section className="bg-white pt-12">
        <div className="max-w-[800px] mx-auto px-6">
          <div className="aspect-[16/9] w-full relative overflow-hidden rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/50">
            <FallbackPanel src={post.image} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Post Content */}
      <article className="py-16">
        <div className="max-w-[800px] mx-auto px-6 prose prose-slate prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-h2:text-3xl prose-p:text-slate-700 prose-p:leading-relaxed prose-a:text-blue-600 hover:prose-a:text-blue-700 prose-li:text-slate-700">
          {renderContent()}
        </div>
      </article>

      {/* Share / Next Steps */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">Want to apply these strategies?</h3>
          <p className="text-slate-600 font-sans mb-8">
            Book a pipeline audit and our team will analyze your current sales motion to find structural growth opportunities.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center h-14 px-8 bg-gradient-primary rounded-md font-bold text-white shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all">
            Request Pipeline Audit
          </Link>
        </div>
      </section>

    </div>
  );
}
