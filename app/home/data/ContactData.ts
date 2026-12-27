import { CiMail } from "react-icons/ci";
import {
  PiFileTextThin,
  PiFilesThin,
  PiGithubLogoThin,
  PiLinkedinLogoThin,
  PiUsersThreeThin,
} from "react-icons/pi";
import { Contact, Links } from "../types/Contact";

const CV_URL = "/cv";
const CL_URL = "/cover-letter";
const REF_URL = "/references";
const MAILTO_URL = "mailto:dev.ervinpepic@gmail.com";
const GITHUB_URL = "https://github.com/ervinpepic";
const LINKEDIN = "https://linkedin.com/in/ervinpepic";

export const contactData: Contact = {
  title: "Contact",
  subtitles: {
    first: "Explore my qualifications, skills, and experience in detail.",
    second: "Social networks",
  },
  description:
    "Feel free to reach out through any of the channels.",
  links: [
    {
      url: CV_URL,
      Icon: PiFileTextThin,
    },
    {
      url: CL_URL,
      Icon: PiFilesThin,
    },
      {
      url: REF_URL,
      Icon: PiUsersThreeThin,
    },
  ],
};

export const ContactLinks: Links[] = [
  {
    url: MAILTO_URL,
    Icon: CiMail,
  },
  {
    url: GITHUB_URL,
    Icon: PiGithubLogoThin,
  },
  {
    url: LINKEDIN,
    Icon: PiLinkedinLogoThin,
  },
];
