import { IconType } from "react-icons";

/** Skills interface representing the structure of skills data.
 *
 * @property {string} title - The title of the skills section.
 * @property {Object} subtitles - An object containing subtitles for the skills section.
 * @property {string} subtitles.first - The first subtitle.
 * @property {string} subtitles.second - The second subtitle.
 * @property {string} subtitles.secondDesc - The description for the second subtitle.
 * @property {SkillGroup[]} programmingLang - An array of SkillGroup objects representing programming languages.
 * @property {SkillGroup[]} otherSkills - An array of SkillGroup objects representing other skills.
 * @property {IconType[]} primaryIcons - An array of IconType objects representing primary icons.
 * @property {IconType[]} secondaryIcons - An array of IconType objects representing secondary icons.
 */
export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Skills {
  title: string;
  subtitles: {
    first: string;
    second: string;
    secondDesc: string;
  };
  programmingLang: SkillGroup[];
  otherSkills: SkillGroup[];
  primaryIcons: IconType[];
  secondaryIcons: IconType[];
}

/** Type definitions for the Contact component and related data structures. */
export interface Links {
  url: string;
  Icon: React.ComponentType<{}>;
}

/** Contact interface representing the structure of contact data.
 *
 * @property {string} title - The title of the contact section.
 * @property {Record<string, string>} subtitles - An object containing subtitles for the contact section.
 * @property {string} description - A description for the contact section.
 * @property {Links[]} links - An array of Links objects representing contact links.
 */
export interface Contact {
  title: string;
  subtitles: Record<string, string>;
  description: string;
  links: Links[];
}
