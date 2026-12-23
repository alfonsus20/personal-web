"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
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

const ARROWS = [
  {
    key: "back",
    name: "Previous screens",
    direction: -1,
    position: "-left-[22px]",
    path: "M10 3 5 8l5 5",
  },
  {
    key: "forward",
    name: "Next screens",
    direction: 1,
    position: "-right-[22px]",
    path: "m6 3 5 5-5 5",
  },
] as const;

const ProjectFlow = ({
  id,
  name,
  tagline,
  description,
  screens,
}: ProjectData) => {
  const [chosenView, setChosenView] = useState<ScreenType | null>(null);
  const [enlarged, setEnlarged] = useState<Screen | null>(null);
  const [canScroll, setCanScroll] = useState({ back: false, forward: false });
  const isWideScreen = useMediaQuery("(min-width: 768px)");
  const strips = useRef<Partial<Record<ScreenType, HTMLDivElement | null>>>({});
  const stepToRestore = useRef(0);

  const views = VIEWS.filter(({ type }) => screens[type]);
  const hasSwitch = views.length > 1;
  const defaultView = isWideScreen ? "desktop" : "mobile";
  const activeView = hasSwitch ? (chosenView ?? defaultView) : views[0].type;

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

  const updateCanScroll = useCallback(() => {
    const strip = strips.current[activeView];
    if (!strip) return;

    const back = strip.scrollLeft > 1;
    const forward =
      strip.scrollLeft < strip.scrollWidth - strip.clientWidth - 1;
    setCanScroll((current) =>
      current.back === back && current.forward === forward
        ? current
        : { back, forward },
    );
  }, [activeView]);

  useEffect(() => {
    const strip = strips.current[activeView];
    if (!strip) return;

    const observer = new ResizeObserver(updateCanScroll);
    observer.observe(strip);
    return () => observer.disconnect();
  }, [activeView, updateCanScroll]);

  const scrollByPage = (direction: number) => {
    const strip = strips.current[activeView];
    if (!strip) return;

    const gap = parseFloat(getComputedStyle(strip).columnGap) || 0;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    strip.scrollBy({
      left: direction * (strip.clientWidth + gap),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const getVisibility = (type: ScreenType) => {
    if (!hasSwitch) return undefined;
    // Until the visitor chooses, CSS picks the view so nothing shifts on load.
    if (!chosenView) return type === "mobile" ? "md:hidden" : "max-md:hidden";
    return type === chosenView ? undefined : "hidden";
  };

  return (
    <article
      id={id}
      className="mb-[clamp(56px,6vw,88px)] grid gap-5 px-gutter last:mb-0 md:grid-cols-[clamp(220px,25vw,340px)_minmax(0,1fr)] md:gap-[clamp(28px,3.4vw,48px)]"
    >
      <div>
        <h2 className="text-[19px] font-semibold leading-snug">{name}</h2>
        <div className="mt-2 max-w-[26em] text-soft [&_a]:underline [&_a]:underline-offset-[0.2em]">
          {description ?? tagline}
        </div>
        {hasSwitch && (
          <div
            role="group"
            aria-label="Screen size"
            className="mt-2 flex gap-6 md:mt-4"
          >
            {views.map((view) => (
              <button
                key={view.type}
                type="button"
                aria-pressed={activeView === view.type}
                className="min-h-11 text-base text-soft decoration-2 underline-offset-8 hover:text-ink aria-pressed:font-medium aria-pressed:text-ink aria-pressed:underline"
                onClick={() => switchTo(view.type)}
              >
                {view.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative min-w-0">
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
            onScroll={updateCanScroll}
            onEnlarge={setEnlarged}
          />
        ))}
        {ARROWS.map((arrow) => (
          <button
            key={arrow.name}
            type="button"
            aria-label={arrow.name}
            aria-disabled={!canScroll[arrow.key]}
            tabIndex={canScroll[arrow.key] ? 0 : -1}
            className={cn(
              "absolute top-[calc(50%-17px)] grid h-11 w-11 -translate-y-1/2 place-items-center rounded-[5px] border border-line bg-white shadow-sm transition-opacity hover:border-[#8b9095] aria-disabled:pointer-events-none aria-disabled:opacity-0 max-md:hidden",
              arrow.position,
            )}
            onClick={() => scrollByPage(arrow.direction)}
          >
            <svg
              aria-hidden
              viewBox="0 0 16 16"
              className="h-4 w-4 fill-none stroke-current stroke-[1.75]"
            >
              <path d={arrow.path} />
            </svg>
          </button>
        ))}
      </div>

      {enlarged && (
        <Lightbox screen={enlarged} onClose={() => setEnlarged(null)} />
      )}
    </article>
  );
};

export default ProjectFlow;
