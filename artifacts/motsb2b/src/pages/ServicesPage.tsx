import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { useConsultation } from "@/components/ui/ConsultationModal";
import { FallbackPanel } from "@/components/ui/FallbackPanel";
import { images } from "@/data/images";
import { Search, Target, Clock, BarChart3, Users, MapPin, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const { openModal } = useConsultation();

  const services = [
    {
      id: "lead-generation",
      icon: Search,
      name: "Lead Generation",
      desc: "Strategic outbound campaigns that identify, target, and engage your ideal buyers at scale. We build the data infrastructure and messaging frameworks needed to consistently fill the top of your funnel with qualified prospects, reducing your reliance on referrals.",
      includes: [
        "ICP and buyer persona development",
        "Target account list building and verification",
        "Multi-touch email and social campaigns",
        "A/B testing of messaging and value propositions"
      ],
      for: "B2B companies needing consistent top-of-funnel volume and brand awareness within specific target markets.",
      image: images.serviceLeadGen
    },
    {
      id: "abm",
      icon: Target,
      name: "Account-Based Marketing",
      desc: "Surgical, highly personalized campaigns targeting high-value enterprise accounts. We align sales and marketing to penetrate specific organizations, engaging multiple stakeholders with tailored messaging that addresses their unique operational challenges.",
      includes: [
        "Tier-1 target account selection",
        "Account mapping and stakeholder identification",
        "Hyper-personalized 1:1 content creation",
        "Orchestrated multi-channel account engagement"
      ],
      for: "Companies selling high-ticket solutions ($50k+) with complex, multi-stakeholder buying cycles.",
      image: images.serviceABM
    },
    {
      id: "appointment-setting",
      icon: Clock,
      name: "Appointment Setting",
      desc: "The critical bridge between a lead and a pipeline opportunity. Our team handles the persistent follow-up required to convert initial interest into a booked, qualified meeting on your sales team's calendar.",
      includes: [
        "Inbound lead rapid response",
        "Outbound prospect qualification",
        "Objection handling and requirement gathering",
        "Direct calendar integration for seamless handoffs"
      ],
      for: "Organizations with closing capacity but insufficient time or resources for the daily grind of prospecting.",
      image: images.serviceAppointment
    },
    {
      id: "demand-generation",
      icon: BarChart3,
      name: "Demand Generation",
      desc: "Creating and capturing market awareness through content, digital channels, and strategic positioning. We build the systems that educate your market and capture existing intent before your competitors do.",
      includes: [
        "Intent data monitoring and actioning",
        "Content syndication strategy",
        "Digital channel optimization",
        "Lead scoring and nurturing workflows"
      ],
      for: "Companies looking to educate a market, establish category leadership, and drive inbound interest.",
      image: images.serviceDemandGen
    },
    {
      id: "sdr-outsourcing",
      icon: Users,
      name: "SDR Outsourcing",
      desc: "Deploying a dedicated, fully managed team of Sales Development Representatives acting as a seamless extension of your brand. We handle the hiring, training, management, and technology stack.",
      includes: [
        "Dedicated SDR resources",
        "Playbook creation and ongoing training",
        "Call coaching and quality assurance",
        "Tech stack provision (CRM, dialers, data tools)"
      ],
      for: "Founders and sales leaders who want scalable outbound capacity without the overhead of internal headcount.",
      image: images.serviceSDR
    },
    {
      id: "sales-outsourcing",
      icon: MapPin,
      name: "Sales Outsourcing",
      desc: "End-to-end commercial execution. We take full ownership of the sales cycle — from initial prospect identification all the way through to negotiation and closing the deal.",
      includes: [
        "Full-cycle sales execution",
        "Pipeline management and forecasting",
        "Contract negotiation support",
        "Closed-won revenue accountability"
      ],
      for: "Technical founders needing immediate commercial execution while they focus on product and operations.",
      image: images.serviceSalesOutsource
    }
  ];

  return (
    <div className="w-full bg-slate-50">
      <Helmet>
        <title>Services | MOTSB2B Pipeline Generation</title>
        <meta name="description" content="End-to-end pipeline infrastructure: Lead Generation, ABM, Appointment Setting, SDR and Sales Outsourcing for B2B companies." />
      </Helmet>

      {/* Hero */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-6 max-w-4xl text-center">
          <span className="eyebrow text-gradient block mb-4">Capabilities</span>
          <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-8 leading-tight">
            Commercial Infrastructure <br/> On Demand
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-sans leading-relaxed max-w-3xl mx-auto">
            We provide the exact commercial capability your organization needs to grow — whether that's filling the top of the funnel, booking qualified meetings, or managing the entire sales cycle.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-12">
        <div className="max-w-[1280px] mx-auto px-6 space-y-24">
          {services.map((service, index) => (
            <div key={service.id} className={`flex flex-col md:flex-row gap-12 lg:gap-20 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2">
                <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                  <service.icon size={32} />
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">{service.name}</h2>
                <p className="text-slate-600 font-sans text-lg leading-relaxed mb-8">
                  {service.desc}
                </p>
                
                <div className="mb-8">
                  <h4 className="font-subheading font-bold text-slate-900 mb-4 uppercase tracking-wider text-sm">Execution Model Includes</h4>
                  <ul className="space-y-3">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 font-sans text-sm">
                        <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-100 p-6 rounded-xl border border-slate-200 mb-8">
                  <h4 className="font-subheading font-bold text-slate-900 mb-2 text-sm uppercase tracking-wider">Best Fit For</h4>
                  <p className="text-slate-600 font-sans text-sm leading-relaxed">{service.for}</p>
                </div>

                <Button onClick={openModal} className="bg-gradient-primary">
                  Get Started with {service.name}
                </Button>
              </div>
              <div className="w-full md:w-1/2 group">
                <div className="aspect-[4/3] w-full relative rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden bg-slate-100">
                  <FallbackPanel src={service.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 bg-slate-900 text-white text-center mt-12">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Not Sure Which Model Fits?</h2>
          <p className="text-slate-400 font-sans mb-10 text-lg">
            Book a consultation. We'll audit your current process and recommend the specific infrastructure you need to hit your commercial targets.
          </p>
          <Button size="lg" onClick={openModal} className="bg-gradient-primary h-14 px-10">
            Book Free Strategy Session
          </Button>
        </div>
      </section>
    </div>
  );
}
