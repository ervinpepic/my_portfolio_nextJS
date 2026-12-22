import React from "react";
import { cardStyle } from "./CardStyle";

const LoadingSkeleton = ({ skeletonCount }: { skeletonCount: number }) => {
  const placeholderArray = Array.from({ length: skeletonCount });
  const {
    skeletonSchoolNameClass,
    skeletonCardClass,
    skeletonTitleClass,
    skeletonSubtitleClass,
    skeletonParagraphClass,
    skeletonParagraphClass2,
    skeletonLinkClass,
  } = cardStyle;

  return (
    <div className="space-y-4">
      {placeholderArray.map((_, rowIndex) => (
        <div key={rowIndex} className="animate-pulse">
          <div className={skeletonSchoolNameClass} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {placeholderArray.map((_, certIndex) => (
              <div key={certIndex} className={skeletonCardClass}>
                <div>
                  <div className={skeletonTitleClass} />
                  <div className={skeletonSubtitleClass} />
                  <div className={skeletonParagraphClass} />
                  <div className={skeletonParagraphClass2} />
                </div>
                <div className="border-t border-gh-border/80 pt-4">
                  <div className={skeletonLinkClass} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;