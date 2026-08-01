import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/ui/ConsultationModal";
import { Target, Users, MapPin, Search, LineChart, Building, Zap } from "lucide-react";

export default function AboutPage() {
  const { openModal } = useConsultation();

  return (
    <div className="w-full bg-slate-50">
      <Helmet>
        <title>About MOTSB2B | Built for Industrial B2B Growth</title>
        <meta name="description" content="MOTSB2B is India's Search-First B2B Pipeline Generation Property, powered by MOTM Technologies. We build predictable sales engines for industrial companies." />
      </Helmet>

      {/* Hero */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-6 max-w-4xl text-center">
          <span className="eyebrow text-gradient block mb-4">Our Purpose</span>
          <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 leading-tight">
            Built for Industrial <br/> B2B Growth
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-sans leading-relaxed max-w-3xl mx-auto">
            MOTSB2B is a commercial acquisition property for B2B companies in India, powered by MOTM Technologies. We exist to solve one specific problem: replacing unpredictable referral dependency with structured, predictable pipeline generation.
          </p>
        </div>
      </section>

      {/* The Gap */}
      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">The Industrial Growth Gap</h2>
              <p className="text-slate-600 font-sans leading-relaxed mb-6">
                Most industrial and engineering B2B companies hit a growth ceiling because they lack structured outreach, consistent follow-up, precise targeting, and a repeatable sales process. 
              </p>
              <p className="text-slate-600 font-sans leading-relaxed mb-8">
                Founders and sales heads are stretched thin, managing operations while trying to hunt for new business. The result? A 'feast or famine' cycle where the pipeline only grows when someone has spare time.
              </p>
              <Button onClick={openModal} className="bg-gradient-primary">
                Request Pipeline Audit
              </Button>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -z-10 translate-x-10 -translate-y-10" />
              <h3 className="text-xl font-display font-bold text-slate-900 mb-6">What We Build</h3>
              <ul className="space-y-4">
                {[
                  "Structured outbound engines",
                  "Consistent multi-touch follow-up",
                  "Surgical Account-Based targeting",
                  "Repeatable, data-driven sales processes"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700 font-sans">
                    <Target className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Detail */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-blue-400 block mb-4">The Methodology</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">The 4-Step Approach</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "01", title: "Strategy", desc: "We begin by auditing your current sales motion, defining your exact Ideal Customer Profile (ICP), and setting aggressive but realistic commercial targets." },
              { num: "02", title: "Direction", desc: "We build the tactical playbook. This includes messaging frameworks that resonate with industrial buyers and a bulletproof data strategy to reach them." },
              { num: "03", title: "Execution", desc: "Our team deploys omnichannel outreach. Whether through dedicated SDRs or targeted campaigns, we execute the daily grind of appointment setting." },
              { num: "04", title: "Improvement", desc: "We don't just set it and forget it. We analyze conversion data continuously to tighten targeting, improve messaging, and accelerate your sales cycles." }
            ].map((step, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-colors">
                <div className="text-3xl font-display font-bold text-blue-400 mb-4">{step.num}</div>
                <h3 className="text-xl font-display font-bold mb-3">{step.title}</h3>
                <p className="text-slate-400 font-sans text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-gradient block mb-4">Why MOTSB2B</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">The Differentiators</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Search, title: "Search-first commercial focus", desc: "Designed entirely to capture active intent and generate pipeline." },
              { icon: Building, title: "Industry specialization", desc: "Deep understanding of manufacturing, engineering, and industrial sectors." },
              { icon: Zap, title: "MOTM Technologies credibility", desc: "Backed by the delivery excellence and infrastructure of MOTM." },
              { icon: Users, title: "Embedded team model", desc: "We act as an extension of your own sales organization." },
              { icon: Target, title: "Omnichannel execution", desc: "Reaching buyers where they are — email, phone, social, and direct." },
              { icon: LineChart, title: "Outcome accountability", desc: "We focus on booked meetings and pipeline value, not vanity metrics." },
              { icon: MapPin, title: "ABM-led approach", desc: "We target accounts that move the needle, rather than spraying and praying." }
            ].map((diff, i) => (
              <div key={i} className="p-6 rounded-xl border border-slate-100 bg-slate-50 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <diff.icon size={20} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-900 mb-2">{diff.title}</h3>
                  <p className="text-slate-600 font-sans text-sm leading-relaxed">{diff.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Band */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-blue-400">
          <div className="pt-4 md:pt-0">
            <p className="font-mono text-5xl font-bold mb-2">140+</p>
            <p className="font-subheading font-medium text-blue-100 uppercase tracking-wider text-sm">Businesses Supported</p>
          </div>
          <div className="pt-8 md:pt-0">
            <p className="font-mono text-5xl font-bold mb-2">100+</p>
            <p className="font-subheading font-medium text-blue-100 uppercase tracking-wider text-sm">Team Members</p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 bg-slate-50 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">Stop Leaving Revenue to Chance</h2>
          <p className="text-slate-600 font-sans mb-10">
            Let's build a predictable machine that scales your business on your terms.
          </p>
          <Button size="lg" onClick={openModal} className="bg-gradient-primary h-14 px-10">
            Request Pipeline Audit
          </Button>
        </div>
      </section>
    </div>
  );
}
