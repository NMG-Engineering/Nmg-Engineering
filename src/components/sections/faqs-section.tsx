import { Badge } from "@/components/ui/badge";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SafeImage } from "@/components/ui/safe-image";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-container";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqsSectionProps {
  faqs?: FaqItem[];
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "faq-sizing",
    question: "How does NMG Engineering determine the right solar system capacity?",
    answer:
      "Our engineers conduct a site survey covering roof area, daily kWh demand, peak appliances, or borehole head depth before recommending an engineered bill of materials.",
  },
  {
    id: "faq-coverage",
    question: "Do you provide solar installation and support outside Sarlahi?",
    answer:
      "Yes. While headquartered in Lalbandi, Sarlahi, our field engineering teams serve commercial, residential, and agricultural sites across all 77 districts of Nepal.",
  },
  {
    id: "faq-amc",
    question: "What does an Annual Maintenance Contract (AMC) cover?",
    answer:
      "Scheduled panel cleaning, Voc/Isc string diagnostics, inverter firmware and fault audits, surge protection inspection, and protective earthing continuity checks.",
  },
  {
    id: "faq-pumping",
    question: "Can solar water pumping systems operate without grid electricity?",
    answer:
      "Yes. Solar MPPT VFD pump packages run directly from photovoltaic arrays with dry-run protection and float-switch irrigation automation.",
  },
];

export function FaqsSection({ faqs }: FaqsSectionProps) {
  const displayFaqs = faqs && faqs.length > 0 ? faqs : DEFAULT_FAQS;

  return (
    <section
      aria-labelledby="faqs-heading"
      className="overflow-x-clip border-b border-border bg-background py-16 sm:py-20 bg-topo-pattern"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Badge variant="outline">Operational Q&amp;A</Badge>
            <h2 id="faqs-heading" className="type-h2 font-bold text-navy">
              Frequently Asked Questions
            </h2>
            <p className="type-body max-w-[65ch] text-muted-foreground">
              Answers on solar PV sizing, nationwide installation across 77 districts,
              agricultural pumping, and lifelong AMC care.
            </p>
            <div className="inline-flex items-center gap-3 rounded-2xl border border-border bg-muted/60 p-3.5">
              <SafeImage
                src="/images/marketing/leaf-bolt-icon.png"
                alt=""
                width={36}
                height={36}
                loading="lazy"
                className="size-9 shrink-0 object-contain"
              />
              <span className="text-xs font-medium text-navy">
                Clean Energy... Brighter Tomorrow.
              </span>
            </div>
          </div>

          <StaggerContainer className="divide-y divide-border rounded-2xl border border-border bg-card px-5 lg:col-span-8 sm:px-6">
            {displayFaqs.map((item) => (
              <StaggerItem key={item.id}>
                <details className="group py-4">
                  <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-heading text-base font-semibold text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-lg text-primary transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="type-body mt-2 max-w-[68ch] text-muted-foreground">
                    {item.answer}
                  </p>
                </details>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </RevealOnScroll>
    </section>
  );
}
