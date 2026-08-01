import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/ui/ConsultationModal";
import { FallbackPanel } from "@/components/ui/FallbackPanel";
import { images } from "@/data/images";
import { ArrowRight } from "lucide-react";

export default function ProjectsPage() {
  const { openModal } = useConsultation();

  const projects = [
    {
      type: "EPC Company",
      outcome: "Pipeline Visibility Beyond Referrals",
      desc: "This engineering, procurement, and construction firm relied heavily on historical relationships and irregular RFP releases. We designed and deployed a structured outbound engine to identify upcoming capital projects earlier in the lifecycle. By securing meetings with facility owners and procurement heads before formal bidding began, we created a predictable, forward-looking pipeline.",
      image: images.proofEPC
    },
    {
      type: "Precision Component Manufacturing MNC",
      outcome: "Scalable Growth with Premium Pricing",
      desc: "Facing intense pressure from low-cost competitors, this manufacturer needed to reposition its value. We implemented an Account-Based Marketing (ABM) strategy targeting specific high-value OEM accounts. The campaigns bypassed price-focused procurement agents to engage operational leaders who valued tight tolerances and supply chain reliability, successfully securing premium-priced contracts.",
      image: images.proofPrecision
    },
    {
      type: "Premium Automation Company",
      outcome: "ABM-Led Growth",
      desc: "Selling complex, six-figure automation systems required navigating large buying committees. We built a hyper-targeted multi-channel campaign to penetrate major industrial accounts. By tailoring the message to the CFO (ROI and labor cost), the COO (throughput and uptime), and the Engineering Head (technical integration), we consistently booked highly qualified discovery meetings.",
      image: images.proofAutomation
    }
  ];

  return (
    <div className="w-full bg-slate-50">
      <Helmet>
        <title>Projects & Case Studies | MOTSB2B</title>
        <meta name="description" content="Proven pipeline generation for EPC, Automation, and Precision Manufacturing companies in India." />
      </Helmet>

      {/* Hero */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-6 max-w-4xl text-center">
          <span className="eyebrow text-gradient block mb-4">Commercial Outcomes</span>
          <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 leading-tight">
            Proof of <br/> Pipeline
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-sans leading-relaxed max-w-3xl mx-auto">
            We measure success in qualified meetings booked and pipeline value created. Here is how we've built predictable commercial engines for complex industrial sales cycles.
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-6 space-y-16">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col md:flex-row group">
              <div className="w-full md:w-5/12 h-64 md:h-auto relative bg-slate-100 overflow-hidden">
                <FallbackPanel src={project.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 bg-slate-900/90 backdrop-blur text-white text-xs font-bold uppercase tracking-wider rounded-md">
                    {project.type}
                  </span>
                </div>
              </div>
              <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-display font-bold text-slate-900 mb-6">{project.outcome}</h3>
                <p className="text-slate-600 font-sans text-base leading-relaxed mb-8">
                  {project.desc}
                </p>
                <div className="mt-auto">
                  <span className="inline-flex items-center gap-2 text-sm font-subheading font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-lg border border-blue-100">
                    Case study details & metrics available on request
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Pipeline Audit Available</h2>
          <p className="text-slate-400 font-sans mb-10 text-lg">
            Let us analyze your current sales motion and identify the structural gaps preventing predictable growth.
          </p>
          <Button size="lg" onClick={openModal} className="bg-gradient-primary h-14 px-10">
            Request Pipeline Audit <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
