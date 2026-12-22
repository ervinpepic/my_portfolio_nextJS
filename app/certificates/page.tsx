import { Metadata } from "next";
import ScrollToTopButton from "./components/ScrollToTopBtn";
import Card from "./components/Card";
import Headings from "./components/Headings";

const Certificates = () => {
  return (
    <div className="min-h-screen bg-gh-bg px-6 py-16">
      <div className="mx-auto w-full max-w-5xl">
        <Headings />
        <Card />
      </div>
      <ScrollToTopButton />
    </div>
  );
};

export const metadata: Metadata = {
  title: "Ervin Pepic | Certificates",
  description: "Ervin Pepic software developer achievements and certificates.",
};

export default Certificates;
