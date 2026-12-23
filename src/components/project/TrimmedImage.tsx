import Image, { ImageProps } from "next/image";

type TrimmedImageProps = Omit<ImageProps, "className">;

/**
 * Shows the centre 71% of a full-width desktop capture, which cuts the empty
 * page margins and the bottom of the page. The parent sets the width.
 */
const TrimmedImage = ({ alt, ...props }: TrimmedImageProps) => (
  <span className="relative block w-full aspect-[1.47] overflow-hidden bg-white">
    <Image
      {...props}
      alt={alt}
      className="absolute left-[-20.42%] top-0 h-auto w-[140.85%] max-w-none"
    />
  </span>
);

export default TrimmedImage;
