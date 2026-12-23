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
  onEnlarge: (screen: Screen) => void;
};

/** One flow, in order, scrolled sideways. */
const ScreenStrip = ({
  ref,
  label,
  type,
  screens,
  className,
  onEnlarge,
}: ScreenStripProps) => {
  const isMobile = type === "mobile";

  return (
    <div
      ref={ref}
      role="group"
      aria-label={`${label}, ${isMobile ? "phone" : "desktop"} screens`}
      tabIndex={0}
      className={cn(
        "relative flex snap-x snap-proximity gap-[clamp(14px,1.6vw,24px)] overflow-x-auto bg-field p-[clamp(18px,2.4vw,36px)] [scroll-padding-left:clamp(18px,2.4vw,36px)] [scrollbar-color:#b4babe_transparent] [scrollbar-width:thin] md:rounded-l-md",
        className,
      )}
    >
      {screens.map((screen) => {
        const imageProps = {
          src: screen.image,
          alt: `${label}: ${screen.caption}`,
        };

        return (
          <figure
            key={screen.caption}
            className={cn(
              "flex-none snap-start",
              isMobile
                ? "w-[clamp(178px,17vw,236px)]"
                : "w-[82vw] md:w-[clamp(290px,42vw,620px)]",
            )}
          >
            <button
              type="button"
              aria-label={`Enlarge: ${screen.caption}`}
              className="block w-full cursor-zoom-in overflow-hidden rounded"
              onClick={() => onEnlarge(screen)}
            >
              {screen.trimMargins ? (
                <TrimmedImage
                  {...imageProps}
                  sizes="(min-width: 768px) 60vw, 116vw"
                />
              ) : (
                <Image
                  {...imageProps}
                  alt={imageProps.alt}
                  sizes={isMobile ? "236px" : "(min-width: 768px) 42vw, 82vw"}
                  className={cn(
                    "w-full bg-white object-top",
                    isMobile
                      ? "aspect-[1/1.74] object-cover"
                      : "h-auto",
                  )}
                />
              )}
            </button>
            <figcaption className="mt-2.5 text-sm text-soft">
              {screen.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
};

export default ScreenStrip;
