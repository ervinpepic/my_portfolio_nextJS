/**
 * This file defines TypeScript interfaces for representing various components of a Curriculum Vitae (CV) or resume.
 * These interfaces are used to structure and type the data related to work experience, education, and language proficiency.
 */

/** ExperienceItem interface representing the structure of a work experience entry.
 *
 * @property {string} role - The job title or role held.
 * @property {string} company - The name of the company or organization.
 * @property {string} [projectUrl] - An optional URL to a project associated with the experience.
 * @property {string} [projectLabel] - An optional label for the project link.
 * @property {string} location - The location of the job or company.
 * @property {string} period - The time period during which the role was held.
 * @property {string[]} highlights - A list of key achievements or responsibilities in the role.
 * @property {string[]} stack - A list of technologies or tools used in the role.
 */
export interface ExperienceItem {
  role: string;
  company: string;
  projectUrl?: string;
  projectLabel?: string;
  location: string;
  period: string;
  highlights: string[];
  stack: string[];
}

/** EducationItem interface representing the structure of an education entry.
 *
 * @property {string} degree - The degree or qualification obtained.
 * @property {string} institution - The name of the educational institution.
 * @property {string} period - The time period during which the education was pursued.
 */
export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}
/** LanguageItem interface representing the structure of a language proficiency entry.
 *
 * @property {string} name - The name of the language.
 * @property {string} level - The proficiency level in the language.
 */
export interface LanguageItem {
  name: string;
  level: string;
}
