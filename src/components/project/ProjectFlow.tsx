"use client";

import { useLayoutEffect, useRef, useState } from "react";
import useMediaQuery from "@/hooks/useMediaQuery";
import { ProjectData, Screen, ScreenType } from "@/types/data";
import cn from "@/utils/classnames";
import Lightbox from "./Lightbox";
import ScreenStrip from "./ScreenStrip";

const VIEWS: { type: ScreenType; name: string }[] = [
  { type: "mobile", name: "Phone" },
  { type: "desktop", name: "Desktop" },
];

const getScreenOffsets = (strip: HTMLElement) => {
  const [first, ...rest] = Array.from(strip.querySelectorAll("figure"));
  return [0, ...rest.map((figure) => figure.offsetLeft - first.offsetLeft)];
};

/** Index of the screen nearest the left edge of the strip. */
const getCurrentStep = (strip: HTMLElement) => {
  const distances = getScreenOffsets(strip).map((offset) =>
    Math.abs(offset - strip.scrollLeft),
  );
  return distances.indexOf(Math.min(...distances));
};

const ProjectFlow = ({
  id,
  name,
  tagline,
  description,
  screens,
}: ProjectData) => {
  const [chosenView, setChosenView] = useState<ScreenType | null>(null);
  const [enlarged, setEnlarged] = useState<Screen | null>(null);
  const isWideScreen = useMediaQuery("(min-width: 768px)");
  const strips = useRef<Partial<Record<ScreenType, HTMLDivElement | null>>>({});
  const stepToRestore = useRef(0);

  const views = VIEWS.filter(({ type }) => screens[type]);
  const hasSwitch = views.length > 1;
  const activeView = chosenView ?? (isWideScreen ? "desktop" : "mobile");

  const switchTo = (type: ScreenType) => {
    const current = strips.current[activeView];
    if (type === activeView || !current) return;

    stepToRestore.current = getCurrentStep(current);
    setChosenView(type);
  };

  // Show the same step after switching between phone and desktop.
  useLayoutEffect(() => {
    const strip = chosenView && strips.current[chosenView];
    if (!strip) return;
    strip.scrollLeft = getScreenOffsets(strip)[stepToRestore.current] ?? 0;
  }, [chosenView]);

  const getVisibility = (type: ScreenType) => {
    if (!hasSwitch) return undefined;
    // Until the visitor chooses, CSS picks the view so nothing shifts on load.
    if (!chosenView) return type === "mobile" ? "md:hidden" : "max-md:hidden";
    return type === chosenView ? undefined : "hidden";
  };

  return (
    <article
      id={id}
      className="mb-[clamp(28px,3vw,44px)] grid gap-4 md:grid-cols-[clamp(220px,25vw,340px)_minmax(0,1fr)] md:gap-[clamp(24px,3vw,48px)] md:pl-[var(--gutter)]"
    >
      <div className="max-md:gutter md:pt-1">
        <h2 className="text-[19px] font-semibold leading-snug">{name}</h2>
        <div className="mt-2 max-w-[26em] text-soft [&_a]:underline [&_a]:underline-offset-[0.2em]">
          {description ?? tagline}
        </div>
        {hasSwitch && (
          <div
            role="group"
            aria-label="Screen size"
            className="mt-4 inline-flex gap-1 rounded-[5px] bg-field p-1"
          >
            {views.map((view) => (
              <button
                key={view.type}
                type="button"
                aria-pressed={activeView === view.type}
                className="min-h-11 rounded-[3px] px-4 text-[15px] text-soft aria-pressed:bg-white aria-pressed:font-medium aria-pressed:text-ink aria-pressed:shadow-sm"
                onClick={() => switchTo(view.type)}
              >
                {view.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="min-w-0">
        {views.map(({ type }) => (
          <ScreenStrip
            key={type}
            ref={(element) => {
              strips.current[type] = element;
            }}
            label={name}
            type={type}
            screens={screens[type] ?? []}
            className={getVisibility(type)}
            onEnlarge={setEnlarged}
          />
        ))}
      </div>

      {enlarged && (
        <Lightbox screen={enlarged} onClose={() => setEnlarged(null)} />
      )}
    </article>
  );
};

export default ProjectFlow;
