import { ContactLinks, contactData } from "../data/ContactData";
import ContactCardBaseLayout from "./cardTemplates/ContactCardBaseLayout";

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