import { portfolioData } from "@/lib/portfolioData";
/** Parser boundary for a future automated PDF or CMS ingestion job. */
export function getPortfolioData() {
  return { ...portfolioData, skills: [...new Set(portfolioData.skills)].sort() };
}
