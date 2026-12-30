import ContactCard from "./home/components/ContactCard";
import HeadinsAndSubheadings from "./home/components/Headings";
import ImageComponent from "./home/components/Image";
import SystemDevCard from "./home/components/SystemDevCard";
import WebDevCard from "./home/components/WebDevCard";

/** Home component representing the main page of the application.
 *
 * @returns {JSX.Element} The rendered Home component.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-gh-bg px-6 py-16">
      <div className="mx-auto w-full max-w-5xl">
        {/* Hero Section */}
        <section className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-6">
            <ImageComponent />
            <HeadinsAndSubheadings />
          </div>
          <ContactCard variant="hero" />
        </section>

        {/* 2x2 Bento Grid */}
        <section className="mt-8 md:mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          <WebDevCard />
          <SystemDevCard />
        </section>

        {/* Footer */}
        <footer className="mt-6 md:mt-12 border-t border-gh-border pt-3">
          <ContactCard variant="footer" />
        </footer>
      </div>
    </div>
  );
}
