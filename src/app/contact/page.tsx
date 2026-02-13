import type { Metadata } from "next";
import { AiChatAssistant } from "@/components/ai-chat-assistant";
import { ScrollReveal } from "@/components/scroll-reveal";
import { siteConfig } from "@/config/site";

const budgetRanges = [
  "$5k - $15k",
  "$15k - $35k",
  "$35k - $75k",
  "$75k+",
];

const directContact = {
  email: "sandeepsm017@gmail.com",
  phone: "+917536885806",
  whatsappUrl: "https://wa.me/917536885806",
};

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consultation for AI software, automation systems, and digital product delivery. Submit requirements, budget, and timeline.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <ScrollReveal>
        <section className="section-card rounded-3xl p-6 md:p-10">
          <p className="section-kicker">Contact / Consultation</p>
          <h1 className="page-heading mt-4 max-w-5xl text-4xl font-semibold text-primary md:text-5xl">
            Start Your AI Consultancy Engagement
          </h1>
          <p className="mt-5 max-w-3xl text-muted">
            Tell us your goals, expected timeline, and budget range. We will
            prepare a consultation-ready scope with recommended delivery paths.
          </p>
        </section>
      </ScrollReveal>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <ScrollReveal delay={40}>
          <section className="section-card rounded-3xl p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-primary">Lead Form</h2>
            <p className="mt-2 text-sm text-muted">
              Fully structured consultation intake form ready for API or CRM connection.
            </p>

            <form className="mt-6 space-y-4">
              <label className="block space-y-2 text-sm text-primary">
                <span>Full Name</span>
                <input className="field-control" name="fullName" placeholder="Your name" required />
              </label>

              <label className="block space-y-2 text-sm text-primary">
                <span>Work Email</span>
                <input
                  type="email"
                  className="field-control"
                  name="email"
                  placeholder="you@company.com"
                  required
                />
              </label>

              <label className="block space-y-2 text-sm text-primary">
                <span>Company</span>
                <input className="field-control" name="company" placeholder="Company name" />
              </label>

              <label className="block space-y-2 text-sm text-primary">
                <span>Service Interest</span>
                <select className="field-control" name="service">
                  <option className="bg-slate-900">AI Consulting</option>
                  <option className="bg-slate-900">Custom Software Development</option>
                  <option className="bg-slate-900">Workflow Automation</option>
                  <option className="bg-slate-900">LLM Integrations</option>
                  <option className="bg-slate-900">Chatbot & Voice AI Systems</option>
                  <option className="bg-slate-900">Data Analytics & Predictive Models</option>
                  <option className="bg-slate-900">UI/UX Engineering</option>
                </select>
              </label>

              <label className="block space-y-2 text-sm text-primary">
                <span>Preferred Conversation Language</span>
                <select className="field-control" name="conversationLanguage" defaultValue="English">
                  <option className="bg-slate-900">English</option>
                  <option className="bg-slate-900">Hindi</option>
                  <option className="bg-slate-900">English + Hindi</option>
                </select>
              </label>

              <fieldset className="space-y-2">
                <legend className="text-sm text-primary">Project Budget Selector</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {budgetRanges.map((budget) => (
                    <label key={budget} className="panel-soft rounded-lg px-3 py-2 text-sm text-primary">
                      <input type="radio" name="budget" value={budget} className="mr-2 accent-cyan-300" />
                      {budget}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="block space-y-2 text-sm text-primary">
                <span>Project Requirements</span>
                <textarea
                  className="field-control min-h-32 resize-y"
                  name="requirements"
                  placeholder="Describe your goal, integrations, timeline, and expected deliverables."
                  required
                />
              </label>

              <label className="block space-y-2 text-sm text-primary">
                <span>Requirement Upload</span>
                <input type="file" className="field-control" name="briefFile" />
              </label>

              <button type="submit" className="gradient-button px-5 py-3 text-sm">
                Submit Consultation Request
              </button>
            </form>
          </section>
        </ScrollReveal>

        <div className="space-y-6">
          <ScrollReveal delay={55}>
            <section className="section-card rounded-3xl p-6">
              <h3 className="text-xl font-semibold text-primary">Direct Contact</h3>
              <p className="mt-2 text-sm text-muted">
                Reach out directly by email, call, or WhatsApp. Conversation available in English and Hindi.
              </p>

              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={`mailto:${directContact.email}`}
                  className="panel-soft block rounded-xl px-4 py-3 text-primary transition hover:opacity-90"
                >
                  Email: {directContact.email}
                </a>
                <a
                  href={`tel:${directContact.phone}`}
                  className="panel-soft block rounded-xl px-4 py-3 text-primary transition hover:opacity-90"
                >
                  Phone: {directContact.phone}
                </a>
                <a
                  href={directContact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="gradient-button block rounded-xl px-4 py-3 text-center text-sm"
                >
                  Join on WhatsApp
                </a>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={70}>
            <section className="section-card rounded-3xl p-6">
              <h3 className="text-xl font-semibold text-primary">Calendar Booking Integration</h3>
              <p className="mt-2 text-sm text-muted">
                Connect this block to Calendly, Google Calendar, or HubSpot meeting links.
              </p>
              <div className="panel-accent mt-4 rounded-2xl border-dashed p-4">
                <p className="text-sm text-primary">Example embed URL placeholder:</p>
                <p className="accent-text mt-1 break-all text-xs">
                  {siteConfig.calendarUrl}
                </p>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <AiChatAssistant />
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
