// SystemDevCard.tsx
import BaseCardLayout from "./cardTemplates/BaseCardLayout";
import { systemDevCardData } from "../data/SysDevData";

/** SystemDevCard component representing a card layout for system programming skills and tools.
 *
 * @returns {JSX.Element} The rendered SystemDevCard component.
 */
const SystemDevCard = () => {
  return <BaseCardLayout {...systemDevCardData} />;
};

export default SystemDevCard;
