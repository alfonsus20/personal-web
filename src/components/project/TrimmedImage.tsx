import Image, { ImageProps } from "next/image";

type TrimmedImageProps = Omit<ImageProps, "className" | "style">;

/**
 * Shows the centre 71% of a full-width desktop capture, which cuts the empty
 * page margins and the bottom of the page. The parent sets the width.
 */
const TrimmedImage = ({ alt, ...props }: TrimmedImageProps) => (
  <span className="relative block w-full aspect-[1.47] overflow-hidden bg-white">
    <Image
      {...props}
      alt={alt}
      className="absolute top-0 max-w-none"
      style={{ width: "140.85%", height: "auto", left: "-20.42%" }}
    />
  </span>
);

export default TrimmedImage;
