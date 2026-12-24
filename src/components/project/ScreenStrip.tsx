"use client";

import Image from "next/image";
import { Ref } from "react";
import { Screen, ScreenType } from "@/types/data";
import cn from "@/utils/classnames";
import TrimmedImage from "./TrimmedImage";

type ScreenStripProps = {
  ref?: Ref<HTMLDivElement>;
  label: string;
  type: ScreenType;
  screens: Screen[];
  className?: string;
  onScroll: () => void;
  onEnlarge: (screen: Screen) => void;
};

/** `sizes` follows the widths. Trimmed captures load 1.4x wider than they show. */
const LAYOUTS = {
  phone: {
    width: "w-[58vw] md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]",
    sizes:
      "(min-width: 1328px) 295px, (min-width: 1024px) 21vw, (min-width: 768px) 28vw, 58vw",
    trimmedSizes: undefined,
  },
  window: {
    width: "w-[84vw] md:w-full lg:w-[calc((100%-20px)/2)]",
    sizes:
      "(min-width: 1328px) 453px, (min-width: 1024px) 33vw, (min-width: 768px) 58vw, 84vw",
    trimmedSizes:
      "(min-width: 1328px) 640px, (min-width: 1024px) 47vw, (min-width: 768px) 82vw, 119vw",
  },
  singleWindow: {
    width: "w-full",
    sizes: "(min-width: 1328px) 925px, (min-width: 768px) 68vw, 92vw",
    trimmedSizes: "(min-width: 1328px) 1300px, (min-width: 768px) 96vw, 130vw",
  },
};

/**
 * One flow, in order. From tablets up a whole number of screens fits the row;
 * on phones the next screen peeks in to invite a swipe.
 */
const ScreenStrip = ({
  ref,
  label,
  type,
  screens,
  className,
  onScroll,
  onEnlarge,
}: ScreenStripProps) => {
  const isMobile = type === "mobile";
  const windowLayout =
    screens.length === 1 ? LAYOUTS.singleWindow : LAYOUTS.window;
  const layout = isMobile ? LAYOUTS.phone : windowLayout;

  return (
    <div
      ref={ref}
      role="group"
      aria-label={`${label}, ${isMobile ? "phone" : "desktop"} screens`}
      tabIndex={0}
      className={cn(
        "relative flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none] max-md:-mx-gutter max-md:scroll-px-gutter md:-mr-px md:pr-px max-md:gap-3.5 max-md:px-gutter [&::-webkit-scrollbar]:hidden",
        className,
      )}
      onScroll={onScroll}
    >
      {screens.map((screen) => {
        const imageProps = {
          src: screen.image,
          alt: `${label}: ${screen.caption}`,
        };

        return (
          <figure
            key={screen.caption}
            className={cn("flex-none snap-start", layout.width)}
          >
            <button
              type="button"
              aria-label={`Enlarge: ${screen.caption}`}
              className="block w-full cursor-zoom-in overflow-hidden rounded-md border border-line transition-colors hover:border-[#8b9095] focus-visible:outline-offset-[-2px]"
              onClick={() => onEnlarge(screen)}
            >
              {screen.trimMargins ? (
                <TrimmedImage {...imageProps} sizes={layout.trimmedSizes} />
              ) : (
                <Image
                  {...imageProps}
                  alt={imageProps.alt}
                  sizes={layout.sizes}
                  className={cn(
                    "w-full bg-white object-top",
                    isMobile ? "aspect-[1/1.74] object-cover" : "h-auto",
                  )}
                />
              )}
            </button>
            <figcaption className="mt-3 text-[15px] leading-snug text-soft">
              {screen.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
};

export default ScreenStrip;
