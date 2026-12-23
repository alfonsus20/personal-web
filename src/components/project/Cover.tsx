import Image from "next/image";
import { CoverLayer, ProjectCover } from "@/types/data";
import cn from "@/utils/classnames";
import TrimmedImage from "./TrimmedImage";
import styles from "./Cover.module.css";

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
      className={cn(isPhone ? styles.phone : styles.window, styles[layer.slot])}
    >
      {layer.trimMargins ? (
        <TrimmedImage {...imageProps} />
      ) : (
        <Image
          {...imageProps}
          alt=""
          className={cn(layer.statusBar && styles.statusBar)}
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
      styles.cover,
      size === "wide" && styles.wide,
      size === "thumb" && styles.thumb,
      className,
    )}
    style={{ background: cover.background }}
  >
    {cover.layers.map((layer) => (
      <Layer key={layer.slot} layer={layer} size={size} />
    ))}
  </div>
);

export default Cover;
