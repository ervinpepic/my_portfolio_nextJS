import { IconType } from "react-icons";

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
