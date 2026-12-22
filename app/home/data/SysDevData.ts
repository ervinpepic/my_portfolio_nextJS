import { AiOutlineApple } from "react-icons/ai";
import { FaGolang } from "react-icons/fa6";
import { PiAndroidLogoThin } from "react-icons/pi";
import { SiJetbrains } from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import { TbBrandCpp, TbBrandKotlin, TbBrandSwift } from "react-icons/tb";
import { Skills } from "../types/Skills";

export const systemDevCardData: Skills = {
    title: "System Programming",
  subtitles: {
    first: "Programming languages & tools",
    second: "Mobile Development",
    secondDesc: "Android & iOS platforms",
  },
  programmingLang: [
    {
      name: "C | C++",
      items: ["Visual Studio", "Code::Blocks"],
    },
    {
      name: "GoLang",
      items: ["Visual Studio Code", "GoLand"],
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
