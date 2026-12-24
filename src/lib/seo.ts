export const portfolioBrandTitle = "Hrishikesh Sanjayrao Shewalkar | Quality Engineering & Automation";

export function createPortfolioHead(title: string, description: string) {
  const fullTitle = title ? `${title} | ${portfolioBrandTitle}` : portfolioBrandTitle;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:site_name", content: portfolioBrandTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
