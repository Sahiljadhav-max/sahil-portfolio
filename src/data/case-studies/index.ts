import { contextCleanCaseStudy } from "./contextclean";
import { autonomousWebOpsCaseStudy } from "./autonomous-web-ops";

export const caseStudies = [
  contextCleanCaseStudy,
  autonomousWebOpsCaseStudy,
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}