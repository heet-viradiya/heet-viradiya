import { portfolioData } from "./portfolio_data";

export { portfolioData };
export type { PortfolioProject } from "./portfolio_data";

export const {
  profile,
  navigation,
  projects,
  experience,
  skillGroups,
  contactLinks,
  sections,
  footer,
} = portfolioData;
export const skills = skillGroups.flatMap((group) => group.items);
