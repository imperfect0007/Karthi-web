import { projectBySlug } from "@/lib/content";

const phase3 = projectBySlug("madhubana-phase-3-serenity");
if (!phase3?.plotSizes?.length || !phase3.pricePerSqFt) {
  throw new Error("Phase 3 needs plot sizes and a rate for the plot sizes page");
}
const rate = phase3.pricePerSqFt;
export const plotRate = `₹${rate.toLocaleString("en-IN")}`;

export const plotSizesPage = {
  path: "/30x40-sites-in-mysore",
  title: "30x40, 30x50 & 40x60 Sites in Mysore | Madhubana Phase 3",
  description:
    "30x40, 30x50 and 40x60 ft sites for sale in Mysore at Madhubana Phase 3, Hebbya. Compare plot areas and guide prices, near Mysuru Airport and Ring Road.",
};

export const plotOptions = phase3.plotSizes.map(({ width, depth }) => {
  const area = width * depth;
  return {
    name: `${width}×${depth}`,
    sqFt: area.toLocaleString("en-IN"),
    sqM: Math.round(area * 0.092903),
    price: `₹${Number(((area * rate) / 100000).toFixed(2))} lakhs`,
  };
});

const smallest = plotOptions[0];

export const plotFaqs = [
  {
    question: "How big is a 30×40 site?",
    answer: `A 30×40 ft site is ${smallest.sqFt} sq ft, or about ${smallest.sqM} sq m.`,
  },
  {
    question: "What does a 30×40 site at Madhubana Phase 3 cost?",
    answer: `At the brochure rate of ${plotRate} per sq. ft., the land comes to ${smallest.price}. Registration, stamp duty and other charges are extra. Ask the team for the current rate.`,
  },
  {
    question: "Which plot sizes are there in Phase 3?",
    answer: `${plotOptions.map((plot) => `${plot.name} ft (${plot.sqFt} sq ft)`).join(", ")}. Ask the team which plot numbers are still open.`,
  },
  {
    question: "Where are the plots?",
    answer:
      "At Hebbya, Mysuru, inside the Greater Mysuru boundary. Mysuru Airport is about five minutes away and the Ring Road about ten.",
  },
  {
    question: "What should I check before buying a site in Mysore?",
    answer:
      "Ask for the title documents, the encumbrance certificate, the khata and the approved layout plan for the exact survey and plot number. Have a lawyer read them before you pay an advance.",
  },
];
