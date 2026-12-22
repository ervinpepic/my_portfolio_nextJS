"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const PiArrowUpThinDynamic = dynamic(
  () => import("react-icons/pi").then((module) => module.PiArrowUpThin),
  { ssr: false }
);

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gh-border bg-gh-surface text-xl text-gh-muted shadow-lg backdrop-blur transition hover:border-gh-muted/50 hover:bg-gh-border/60 hover:text-gh-text"
    >
      <PiArrowUpThinDynamic />
    </button>
  );
};

export default ScrollToTopButton;
