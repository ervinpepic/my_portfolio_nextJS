// SystemDevCard.tsx
import BaseCardLayout from "./cardTemplates/BaseCardLayout";
import { systemDevCardData } from "../data/SysDevData";

const SystemDevCard = () => {
  return <BaseCardLayout {...systemDevCardData} />;
};

export default SystemDevCard;
