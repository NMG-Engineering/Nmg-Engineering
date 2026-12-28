export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DEFAULT_FAQS: FaqItem[] = [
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
      "Yes. While headquartered in Lalbandi-07, Sarlahi, our field engineering teams serve commercial, residential, and agricultural sites across all 77 districts of Nepal.",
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
