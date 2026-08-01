import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/ui/ConsultationModal";
import { FallbackPanel } from "@/components/ui/FallbackPanel";
import { images } from "@/data/images";

export default function IndustriesPage() {
  const { openModal } = useConsultation();

  const industries = [
    {
      id: "engineering",
      name: "Industrial & Engineering",
      pain: "Highly technical sales cycles stuck relying on word-of-mouth and trade shows for inconsistent deal flow.",
      solution: "We build structured outbound engines that speak the technical language of your buyers, positioning your engineering capabilities directly in front of procurement and facility heads.",
      image: images.industryEngineering
    },
    {
      id: "automation",
      name: "Automation",
      pain: "Difficulty articulating the ROI of high-ticket automated solutions to non-technical financial stakeholders.",
      solution: "Account-Based Marketing targeting cross-functional buying committees, ensuring technical fit aligns with financial justification.",
      image: images.industryAutomation
    },
    {
      id: "packaging",
      name: "Packaging",
      pain: "Commoditized perception in a crowded market leading to price wars and margin erosion.",
      solution: "Targeted outreach focused on specific high-value use cases (e.g., sustainability, compliance) to elevate positioning and protect margins.",
      image: images.industryPackaging
    },
    {
      id: "electrical",
      name: "Electrical & Industrial Equipment",
      pain: "Long replacement cycles mean missing the narrow window when buyers are actually in-market.",
      solution: "Always-on demand generation and consistent follow-up to ensure your brand is top-of-mind the moment an equipment refresh cycle begins.",
      image: images.industryElectrical
    },
    {
      id: "renewable",
      name: "Renewable Energy",
      pain: "Navigating complex regulatory environments and multi-year project approvals.",
      solution: "Strategic appointment setting with key developers, consultants, and government liaisons to insert your solutions early in the project lifecycle.",
      image: images.industryRenewable
    },
    {
      id: "epc",
      name: "EPC (Engineering, Procurement, Construction)",
      pain: "Losing major project bids because relationships weren't established before the RFP was issued.",
      solution: "Surgical ABM identifying upcoming capital projects and securing early meetings with project owners long before the formal bidding process.",
      image: images.industryEPC
    },
    {
      id: "precision",
      name: "Precision Component Manufacturing",
      pain: "Competing globally on price rather than quality and reliability capabilities.",
      solution: "Outbound campaigns highlighting quality control, tight tolerances, and supply chain reliability to premium OEM buyers.",
      image: images.industryPrecision
    },
    {
      id: "software",
      name: "B2B Software",
      pain: "High customer acquisition costs and difficulty penetrating traditional, legacy industrial accounts.",
      solution: "SDR outsourcing specialized in industrial software sales, breaking through traditional gatekeepers to secure product demos with operational leaders.",
      image: images.industrySoftware
    }
  ];

  return (
    <div className="w-full bg-slate-50">
      <Helmet>
        <title>Industries | MOTSB2B Pipeline Generation</title>
        <meta name="description" content="Specialized pipeline generation for Indian Manufacturing, Engineering, Automation, EPC, and Industrial sectors." />
      </Helmet>

      {/* Hero */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-6 max-w-4xl text-center">
          <span className="eyebrow text-gradient block mb-4">Domain Expertise</span>
          <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 leading-tight">
            We Speak <br/> Industrial
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-sans leading-relaxed max-w-3xl mx-auto">
            Generic B2B lead generation doesn't work for complex technical sales. We specialize exclusively in the sectors where technical fit, operational reliability, and commercial trust intersect.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((ind, index) => (
              <div key={ind.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:shadow-xl transition-shadow group">
                <div className="h-64 w-full relative bg-slate-100 overflow-hidden">
                  <FallbackPanel src={ind.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-display font-bold text-slate-900 mb-6">{ind.name}</h3>
                  <div className="space-y-6 flex-grow">
                    <div>
                      <h4 className="font-subheading font-bold text-amber-600 mb-2 uppercase tracking-wider text-xs">The Challenge</h4>
                      <p className="text-slate-600 font-sans text-sm leading-relaxed">{ind.pain}</p>
                    </div>
                    <div>
                      <h4 className="font-subheading font-bold text-blue-600 mb-2 uppercase tracking-wider text-xs">The MOTSB2B Solution</h4>
                      <p className="text-slate-600 font-sans text-sm leading-relaxed">{ind.solution}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Operate in a Niche Sub-Sector?</h2>
          <p className="text-slate-400 font-sans mb-10 text-lg">
            Our approach works because it is fundamentally research-driven. We can build a custom data and outreach model for highly specific technical niches.
          </p>
          <Button size="lg" onClick={openModal} className="bg-gradient-primary h-14 px-10">
            Discuss Your Specific Market
          </Button>
        </div>
      </section>
    </div>
  );
}
