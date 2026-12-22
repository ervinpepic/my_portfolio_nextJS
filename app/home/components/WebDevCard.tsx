import BaseCardLayout from "./cardTemplates/BaseCardLayout";
import { webDevCardData } from "../data/WebDevData";

const WebDevCard = () => {
  return <BaseCardLayout {...webDevCardData} />;
};

export default WebDevCard;