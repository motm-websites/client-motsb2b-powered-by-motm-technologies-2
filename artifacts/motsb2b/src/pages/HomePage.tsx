import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/ui/ConsultationModal";
import { images } from "@/data/images";
import { FallbackPanel } from "@/components/ui/FallbackPanel";
import { motion } from "framer-motion";
import { Target, Users, Factory, MapPin, Search, BarChart3, Clock, CheckCircle } from "lucide-react";
import { posts } from "@/data/posts";
import { Link } from "wouter";

const FADE_UP = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const STAGGER = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function HomePage() {
  const { openModal } = useConsultation();

  return (
    <div className="w-full">
      <Helmet>
        <title>MOTSB2B | India's Search-First B2B Pipeline Generation Property</title>
        <meta name="description" content="We build the machine that replaces referrals. Structured outbound, precise ABM, and predictable pipeline for Indian manufacturing and engineering companies." />
        <link rel="canonical" href="https://motsb2b.com/" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "MOTSB2B",
              "legalName": "MOTM Technologies",
              "description": "India's Search-First B2B Pipeline Generation Property",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat No.-1337/1, Pune-Nagar Road",
                "addressLocality": "Wagholi, Pune",
                "postalCode": "412207",
                "addressCountry": "IN"
              },
              "areaServed": "IN"
            }
          `}
        </script>
      </Helmet>

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-10 pb-20 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 w-full h-full z-0">
          {/* We check for video, otherwise fallback to image slot */}
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="object-cover w-full h-full opacity-20"
            src="/hero-1.mp4"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const img = e.currentTarget.nextElementSibling as HTMLElement;
              if(img) img.style.display = 'block';
            }}
          />
          <div className="hidden absolute inset-0 w-full h-full">
            <FallbackPanel src={images.heroPoster} className="w-full h-full object-cover opacity-30" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50/95 via-slate-50/80 to-transparent" />
        </div>

        <div className="max-w-[1280px] w-full mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden" animate="visible" variants={STAGGER}
            className="max-w-3xl"
          >
            <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-xs font-subheading font-bold text-blue-900 tracking-wider uppercase">India's Search-First B2B Pipeline Property</span>
            </motion.div>
            
            <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl font-display font-black leading-[1.1] text-slate-900 mb-6">
              Stop Waiting For <br/>
              <span className="text-gradient">Referrals.</span> Build A <br/>
              Predictable Pipeline.
            </motion.h1>
            
            <motion.p variants={FADE_UP} className="text-lg md:text-xl text-slate-600 font-sans mb-10 max-w-2xl leading-relaxed">
              Most industrial B2B companies run on referrals. We build the machine that replaces them — structured outreach, exact targeting, qualified meetings, and predictable sales pipeline.
            </motion.p>
            
            <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={openModal} className="bg-gradient-primary h-14 px-8 text-base">
                Get Lead Generation Plan
              </Button>
              <Button size="lg" variant="outline" onClick={openModal} className="h-14 px-8 text-base border-slate-300 hover:bg-slate-100">
                Book Consultation
              </Button>
            </motion.div>
            
            <motion.div variants={FADE_UP} className="mt-16 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-mono text-2xl font-bold text-slate-900">140+</p>
                <p className="text-sm font-subheading text-slate-500 font-medium">Businesses Supported</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-slate-900">100+</p>
                <p className="text-sm font-subheading text-slate-500 font-medium">Team Members</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-slate-900">100%</p>
                <p className="text-sm font-subheading text-slate-500 font-medium">Industrial & Mfg Focus</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PAIN POINTS SECTION */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-gradient block mb-4">Sound Familiar?</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">The Growth Ceiling For Indian B2B Companies</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Inconsistent Lead Flow",
                desc: "Relying heavily on referrals and trade shows creates a 'feast or famine' cycle."
              },
              {
                icon: Target,
                title: "Poor Targeting",
                desc: "Wasting time on bad-fit prospects instead of decision-makers with budget."
              },
              {
                icon: Users,
                title: "Lack of Sales Resource",
                desc: "Founders spending time prospecting instead of closing deals or running the business."
              }
            ].map((pain, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
                  <pain.icon size={24} strokeWidth={2} />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{pain.title}</h3>
                <p className="text-slate-600 font-sans leading-relaxed">{pain.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <span className="eyebrow text-gradient block mb-4">Core Capabilities</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">End-to-End Pipeline Infrastructure</h2>
            </div>
            <Link href="/services" className="text-blue-600 font-subheading font-bold hover:text-blue-700 transition-colors flex items-center gap-1 group">
              View All Services
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Lead Generation", desc: "Data-driven outbound engines that consistently place your company in front of ideal buyers.", image: images.serviceLeadGen, icon: Search },
              { title: "Account-Based Marketing", desc: "Surgical targeting of high-value accounts with personalized outreach and content.", image: images.serviceABM, icon: Target },
              { title: "Appointment Setting", desc: "Qualifying and booking meetings with decision-makers who are ready to evaluate solutions.", image: images.serviceAppointment, icon: Clock },
              { title: "Demand Generation", desc: "Creating market awareness and capturing existing intent across digital channels.", image: images.serviceDemandGen, icon: BarChart3 },
              { title: "SDR Outsourcing", desc: "Deploying a trained, dedicated team of Sales Development Reps representing your brand.", image: images.serviceSDR, icon: Users },
              { title: "Sales Outsourcing", desc: "End-to-end management of the sales cycle, from first contact to close.", image: images.serviceSalesOutsource, icon: MapPin },
            ].map((svc, i) => (
              <div key={i} className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-blue-900/5 transition-all hover:-translate-y-1 flex flex-col">
                <div className="h-48 w-full relative overflow-hidden bg-slate-100">
                  <FallbackPanel src={svc.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <svc.icon size={20} className="text-blue-600" />
                    <h3 className="text-xl font-display font-bold text-slate-900">{svc.title}</h3>
                  </div>
                  <p className="text-slate-600 font-sans text-sm mb-6 flex-grow leading-relaxed">{svc.desc}</p>
                  <Link href="/services" className="text-sm font-subheading font-bold text-slate-900 hover:text-blue-600 transition-colors mt-auto flex items-center gap-1">
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-gradient block mb-4">Our Approach</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">How We Build The Machine</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-8 left-12 right-12 h-[2px] bg-slate-100 z-0" />
            
            {[
              { num: "01", title: "Strategy", desc: "Auditing your current motion, defining ICPs, and setting commercial targets." },
              { num: "02", title: "Direction", desc: "Building the playbook, messaging frameworks, and data strategy." },
              { num: "03", title: "Execution", desc: "Deploying omnichannel outreach, SDRs, and appointment setting." },
              { num: "04", title: "Improvement", desc: "Analyzing conversion data to tighten targeting and accelerate sales cycles." }
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-blue-600 text-blue-600 flex items-center justify-center font-display font-bold text-xl mb-6 shadow-lg shadow-blue-900/10">
                  {step.num}
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 font-sans text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES SERVED */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
            <h2 className="text-2xl md:text-3xl font-display font-bold">Industrial Specialties</h2>
            <Link href="/industries" className="text-sm font-subheading font-bold text-blue-400 hover:text-white transition-colors">
              View Industry Detail →
            </Link>
          </div>
          <div className="flex flex-wrap gap-4">
            {[
              "Industrial & Engineering", "Automation", "Packaging", "Electrical Equipment",
              "Renewable Energy", "EPC", "Precision Manufacturing", "B2B Software"
            ].map((ind, i) => (
              <div key={i} className="px-5 py-2.5 rounded-full border border-slate-700 bg-slate-800/50 text-sm font-subheading font-medium whitespace-nowrap">
                {ind}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-gradient block mb-4">Commercial Outcomes</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">Proven Pipeline Generation</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { type: "EPC Company", outcome: "Pipeline Visibility Beyond Referrals", desc: "Structured outbound engine establishing direct relationships with facility owners and procurement heads.", image: images.proofEPC },
              { type: "Precision Manufacturing MNC", outcome: "Scalable Growth with Premium Pricing", desc: "ABM approach shifting focus from low-margin competitive bids to high-value strategic partnerships.", image: images.proofPrecision },
              { type: "Premium Automation Company", outcome: "ABM-Led Growth", desc: "Hyper-targeted campaigns converting major industrial accounts to automated solutions.", image: images.proofAutomation },
            ].map((proof, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden flex flex-col">
                <div className="h-48 w-full relative">
                  <FallbackPanel src={proof.image} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur text-slate-900 text-xs font-bold uppercase tracking-wider rounded-md">
                      {proof.type}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-xl font-display font-bold text-slate-900 mb-4">{proof.outcome}</h3>
                  <p className="text-slate-600 font-sans text-sm mb-6 flex-grow">{proof.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 font-sans text-sm italic">
            Detailed case studies and performance metrics available on request.
          </p>
        </div>
      </section>

      {/* INSIGHTS PREVIEW */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="eyebrow text-gradient block mb-4">Latest Insights</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">Commercial Strategy</h2>
            </div>
            <Link href="/insights" className="text-blue-600 font-subheading font-bold hover:text-blue-700 transition-colors flex items-center gap-1 group">
              View All Insights <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.slice(0, 3).map((post, i) => (
              <Link key={i} href={`/insights/${post.slug}`} className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                <div className="h-48 w-full relative overflow-hidden bg-slate-100">
                  <FallbackPanel src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-md">
                      {post.category}
                    </span>
                    <span className="text-slate-400 text-xs font-mono">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 font-sans text-sm mb-6 flex-grow line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto font-subheading font-bold text-slate-900 text-sm flex items-center gap-1">
                    Read Article →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:24px_24px]" />
        <div className="max-w-[1280px] mx-auto px-6 relative z-10 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-display font-black mb-6">Ready to Build Predictable Pipeline?</h2>
          <p className="text-lg text-slate-400 font-sans mb-10 max-w-2xl mx-auto">
            Stop guessing where your next quarter's revenue will come from. Let's audit your current sales motion and identify the gaps.
          </p>
          <Button size="lg" onClick={openModal} className="bg-gradient-primary h-14 px-10 text-lg font-bold shadow-lg shadow-blue-500/20">
            Book Free Strategy Session
          </Button>
        </div>
      </section>

    </div>
  );
}
