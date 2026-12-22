import { BiLogoDjango, BiLogoFlask } from "react-icons/bi";
import { DiPostgresql } from "react-icons/di";
import { FaLaravel, FaPhp, FaReact, FaWordpressSimple } from "react-icons/fa";
import { LiaDrupal } from "react-icons/lia";
import { PiAngularLogoLight } from "react-icons/pi";
import { RiJavascriptLine } from "react-icons/ri";
import { SiMysql } from "react-icons/si";
import {
  TbBrandFirebase,
  TbBrandMongodb,
  TbBrandNextjs,
  TbBrandPython,
  TbBrandTypescript,
} from "react-icons/tb";
import { Skills } from "../types/Skills";

export const webDevCardData: Skills = {
  title: "Web Development",
  subtitles: {
    first: "Programming languages and frameworks",
    second: "Databases",
    secondDesc: "Relational & NoSQL data stores",
  },

  programmingLang: [
    {
      name: "TypeScript | JavaScript",
      items: ["Angular", "React", "Next.js"],
    },
    {
      name: "PHP",
      items: ["Laravel", "Drupal", "WordPress"],
    },
    {
      name: "Python",
      items: ["Django", "Flask"],
    },
  ],
  otherSkills: [
    {
      name: "SQL",
      items: ["MySQL", "Postgres"],
    },
    {
      name: "NoSQL",
      items: ["MongoDB", "Firebase"],
    },
  ],
  primaryIcons: [
    TbBrandTypescript,
    RiJavascriptLine,
    PiAngularLogoLight,
    FaReact,
    TbBrandNextjs,
    FaPhp,
    LiaDrupal,
    FaWordpressSimple,
    FaLaravel,
    TbBrandPython,
    BiLogoDjango,
    BiLogoFlask,
  ],
  secondaryIcons: [SiMysql, DiPostgresql, TbBrandMongodb, TbBrandFirebase],
};
