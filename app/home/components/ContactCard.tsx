import { ContactLinks, contactData } from "../data/ContactData";
import ContactCardBaseLayout from "./cardTemplates/ContactCardBaseLayout";

/** ContactCard component representing a card layout for contact information and links.
 *
 * @param {Object} props - The props for the ContactCard component.
 * @param {"hero" | "footer"} [props.variant="footer"] - The variant of the contact card layout.
 * @returns {JSX.Element} The rendered ContactCard component.
 */
const ContactCard = ({
  variant = "footer",
}: {
  variant?: "hero" | "footer";
}) => {
  const { title, subtitles, links, description } = contactData;
  return (
    <ContactCardBaseLayout
      title={title}
      subtitleFirst={subtitles.first}
      cvLinks={links}
      subtitleSecond={subtitles.second}
      description={description}
      contactLinks={ContactLinks}
      variant={variant}
    />
  );
};

export default ContactCard;