import Image from "next/image";

/** ImageComponent representing a profile image with specific styling.
 *
 * @returns {JSX.Element} The rendered ImageComponent.
 */
const ImageComponent = () => {
  return (
    <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl border border-gh-border bg-gh-surface shadow-xl">
      <Image
        src="/static/images/profile/pfp_2027.png"
        alt="Ervin Pepic Profile Photo"
        fill
        preload
        sizes="96px"
        className="object-cover object-top"
      />
    </div>
  );
};

export default ImageComponent;
