import Image from "next/image";
import { CoverLayer, CoverSlot, ProjectCover } from "@/types/data";
import cn from "@/utils/classnames";
import TrimmedImage from "./TrimmedImage";

type CoverSize = "wide" | "half" | "thumb";

type CoverProps = {
  cover: ProjectCover;
  size?: CoverSize;
  className?: string;
};

const IMAGE_SIZES: Record<CoverSize, { phone: string; window: string }> = {
  wide: {
    phone: "(min-width: 1328px) 270px, (min-width: 768px) 20vw, 36vw",
    window: "(min-width: 1328px) 1160px, (min-width: 768px) 88vw, 130vw",
  },
  half: {
    phone: "(min-width: 1328px) 250px, (min-width: 768px) 19vw, 38vw",
    window: "(min-width: 1328px) 860px, (min-width: 768px) 65vw, 130vw",
  },
  thumb: { phone: "96px", window: "320px" },
};

const COVER_CLASSES: Record<CoverSize, string> = {
  wide: "md:aspect-[2.1]",
  half: "",
  thumb: "rounded",
};

/*
 * Every device is sized in cqw, so a cover scales as one picture from a
 * full-width hero down to a timeline thumbnail. A phone's bezel and corners
 * follow its width, --w.
 */
const SLOT_CLASSES: Record<CoverSlot, string> = {
  // Three phones, outer two tilted
  phoneTiltLeft: "left-[-3cqw] top-[25cqw] -rotate-[7deg] [--w:34cqw]",
  phoneTiltCenter: "left-[33cqw] top-[18cqw] [--w:34cqw]",
  phoneTiltRight: "left-[69cqw] top-[25cqw] rotate-[7deg] [--w:34cqw]",
  // Two large phones, staggered
  phoneDuoFront: "left-[9cqw] top-[9cqw] [--w:38cqw]",
  phoneDuoBack: "left-[53cqw] top-[22cqw] [--w:38cqw]",
  // Three upright phones
  phoneRowLeft: "left-[-1cqw] top-[27cqw] [--w:31cqw]",
  phoneRowCenter: "left-[32.5cqw] top-[12cqw] [--w:35cqw]",
  phoneRowRight: "left-[70cqw] top-[27cqw] [--w:31cqw]",
  // A window with a phone in front
  windowBeside: "left-[7cqw] top-[7cqw] w-[92cqw]",
  phoneBeside: "left-[56cqw] top-[20cqw] [--w:36cqw]",
  // Single windows
  windowBleedRight: "left-[9cqw] top-[10cqw] w-[124cqw]",
  windowBleedRightLarge: "left-[9cqw] top-[10cqw] w-[152cqw]",
  windowBleedLeft: "right-[9cqw] top-[10cqw] w-[124cqw]",
  windowWhole: "left-[8cqw] top-[16.4cqw] w-[84cqw]",
  // Two overlapping windows
  windowStackBack: "left-[27cqw] top-[9cqw] w-[108cqw]",
  windowStackFront: "left-[-7cqw] top-[26cqw] w-[80cqw]",
};

/** Changes for the wide cover, which is flatter from tablets up. */
const WIDE_SLOT_CLASSES: Partial<Record<CoverSlot, string>> = {
  windowBeside: "md:w-[62cqw]",
  phoneBeside: "md:left-[71cqw] md:top-[10cqw] md:[--w:20cqw]",
};

const Layer = ({ layer, size }: { layer: CoverLayer; size: CoverSize }) => {
  const isPhone = layer.slot.startsWith("phone");
  const imageProps = {
    src: layer.image,
    alt: "",
    sizes: IMAGE_SIZES[size][isPhone ? "phone" : "window"],
    placeholder: size === "thumb" ? ("empty" as const) : ("blur" as const),
  };

  return (
    <span
      className={cn(
        "absolute block shadow-[0_2cqw_5cqw_-1cqw_rgb(10_20_35/0.36)]",
        isPhone
          ? "w-[var(--w)] rounded-[calc(var(--w)*0.155)] bg-[#0d0e0f] p-[calc(var(--w)*0.03)]"
          : "overflow-hidden rounded-[0.7cqw] bg-white",
        SLOT_CLASSES[layer.slot],
        size === "wide" && WIDE_SLOT_CLASSES[layer.slot],
      )}
    >
      {layer.trimMargins ? (
        <TrimmedImage {...imageProps} />
      ) : (
        <Image
          {...imageProps}
          alt=""
          className={cn(
            "w-full",
            isPhone
              ? "aspect-[1/2.16] rounded-[calc(var(--w)*0.126)] bg-white object-cover object-top"
              : "h-auto",
            layer.statusBar &&
              "border-t-[length:calc(var(--w)*0.085)] border-white",
          )}
        />
      )}
    </span>
  );
};

/** Decorative: the project name always sits next to it. */
const Cover = ({ cover, size = "half", className }: CoverProps) => (
  <div
    aria-hidden
    className={cn(
      "relative aspect-[5/4] overflow-hidden rounded-md [container-type:inline-size]",
      COVER_CLASSES[size],
      cover.background,
      className,
    )}
  >
    <div className="absolute inset-0 transition-transform duration-300 group-hover/project:scale-[1.04] motion-reduce:transform-none">
      {cover.layers.map((layer) => (
        <Layer key={layer.slot} layer={layer} size={size} />
      ))}
    </div>
  </div>
);

export default Cover;
