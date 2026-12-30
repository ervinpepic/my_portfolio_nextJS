import { AiOutlineApple } from "react-icons/ai";
import { FaGolang } from "react-icons/fa6";
import { PiAndroidLogoThin } from "react-icons/pi";
import { SiJetbrains } from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import { TbBrandCpp, TbBrandKotlin, TbBrandSwift } from "react-icons/tb";
import { Skills } from "../types";

/** SystemDevCardData object representing the skills and tools related to system programming.
 *
 * @type {Skills} systemDevCardData - An object containing information about system programming skills and tools.
 */
export const systemDevCardData: Skills = {
  title: "System Programming",
  subtitles: {
    first: "Languages & IDEs",
    second: "Mobile Development",
    secondDesc: "Native Android & iOS",
  },
  programmingLang: [
    {
      name: "C | C++",
      items: ["Visual Studio", "Code::Blocks"],
    },
    {
      name: "Go",
      items: ["VS Code", "GoLand"],
    },
    {
      name: "Java",
      items: ["Eclipse", "NetBeans"],
    },
  ],
  otherSkills: [
    {
      name: "Kotlin | Java",
      items: ["Android Studio"],
    },
    {
      name: "Swift",
      items: ["Xcode"],
    },
  ],
  primaryIcons: [TbBrandCpp, FaGolang, DiVisualstudio, SiJetbrains],
  secondaryIcons: [
    TbBrandKotlin,
    PiAndroidLogoThin,
    TbBrandSwift,
    AiOutlineApple,
  ],
};
