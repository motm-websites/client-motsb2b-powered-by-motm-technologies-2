import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PROJECT_ID } from "@/config/site";
import { useState } from "react";
import { MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useConsultation } from "@/components/ui/ConsultationModal";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const { openModal } = useConsultation();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const response = await fetch("https://studio.b2botix.ai/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: PROJECT_ID, ...data }),
      });

      if (!response.ok) throw new Error("Failed to submit");

      setIsSuccess(true);
      form.reset();
    } catch (error) {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      <Helmet>
        <title>Contact | MOTSB2B Pipeline Generation</title>
        <meta name="description" content="Contact MOTSB2B to start building predictable pipeline for your industrial B2B company in India." />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "MOTSB2B",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat No.-1337/1, Pune-Nagar Road",
                "addressLocality": "Wagholi, Pune",
                "postalCode": "412207",
                "addressCountry": "IN"
              }
            }
          `}
        </script>
      </Helmet>

      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-gradient block mb-4">Get Started</span>
            <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-6">
              Start Building Your Pipeline
            </h1>
            <p className="text-lg text-slate-600 font-sans leading-relaxed">
              Whether you need targeted lead generation, appointment setting, or a full pipeline audit, our team is ready to execute.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Form */}
            <div className="bg-white p-8 md:p-10 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Send us a message</h2>
              
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 text-center bg-blue-50/50 rounded-xl border border-blue-100">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Request Received</h3>
                  <p className="text-slate-600">We'll be in touch shortly to schedule your session.</p>
                  <Button variant="outline" className="mt-6" onClick={() => setIsSuccess(false)}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {errorMsg && (
                      <div className="p-4 text-sm text-destructive bg-destructive/10 rounded-lg font-medium border border-destructive/20">
                        {errorMsg}
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-subheading font-bold text-slate-700">Full Name *</FormLabel>
                            <FormControl>
                              <Input className="h-12 bg-slate-50 border-slate-200 focus:bg-white" placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-subheading font-bold text-slate-700">Work Email *</FormLabel>
                            <FormControl>
                              <Input className="h-12 bg-slate-50 border-slate-200 focus:bg-white" placeholder="john@company.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-subheading font-bold text-slate-700">Phone</FormLabel>
                            <FormControl>
                              <Input className="h-12 bg-slate-50 border-slate-200 focus:bg-white" placeholder="+91..." {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-subheading font-bold text-slate-700">Company Name</FormLabel>
                            <FormControl>
                              <Input className="h-12 bg-slate-50 border-slate-200 focus:bg-white" placeholder="Acme Mfg" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-subheading font-bold text-slate-700">How can we help?</FormLabel>
                          <FormControl>
                            <Textarea 
                              className="min-h-[120px] bg-slate-50 border-slate-200 focus:bg-white resize-none" 
                              placeholder="Tell us about your current pipeline challenges..." 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full bg-gradient-primary h-14 text-base font-bold" disabled={isSubmitting}>
                      {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Submit Request"}
                    </Button>
                  </form>
                </Form>
              )}
            </div>

            {/* Info Panel */}
            <div className="flex flex-col gap-12">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <MapPin className="text-blue-600" />
                  Headquarters
                </h3>
                <address className="not-italic text-slate-600 font-sans leading-relaxed p-6 bg-white rounded-xl border border-slate-200">
                  Beside Mahindra Showroom,<br />
                  First Floor, Reality Warehousing Pvt Ltd,<br />
                  Gat No.-1337/1, Pune-Nagar Road,<br />
                  Wagholi, Pune – 412207<br />
                  Maharashtra, India
                </address>
              </div>

              <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20 -z-0 translate-x-10 -translate-y-10" />
                <h3 className="text-xl font-display font-bold mb-4 relative z-10">Alternative Options</h3>
                <p className="text-slate-400 font-sans mb-8 relative z-10 text-sm leading-relaxed">
                  Want to speak with an expert directly without filling out a full brief? Book a quick consultation slot.
                </p>
                <div className="flex flex-col gap-4 relative z-10">
                  <Button onClick={openModal} className="bg-white text-slate-900 hover:bg-slate-100 font-bold w-full justify-center">
                    Book Consultation
                  </Button>
                  <Button onClick={openModal} variant="outline" className="border-slate-700 text-white hover:bg-slate-800 font-bold w-full justify-center">
                    Request Pipeline Audit
                  </Button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
