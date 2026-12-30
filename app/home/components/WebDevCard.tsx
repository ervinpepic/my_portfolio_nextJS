import BaseCardLayout from "./cardTemplates/BaseCardLayout";
import { webDevCardData } from "../data/WebDevData";

/** WebDevCard component representing a card layout for web development skills and tools.
 *
 * @returns {JSX.Element} The rendered WebDevCard component.
 */
const WebDevCard = () => {
  return <BaseCardLayout {...webDevCardData} />;
};

export default WebDevCard;