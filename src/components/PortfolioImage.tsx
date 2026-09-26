import type { ImgHTMLAttributes } from "react";
import { IMAGE_DIMENSIONS } from "../data/imageDimensions";

type PortfolioImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "alt" | "decoding" | "height" | "loading" | "src" | "width"
> & {
  src: string;
  alt: string;
  priority?: boolean;
};

export function PortfolioImage({
  src,
  alt,
  priority = false,
  ...props
}: PortfolioImageProps) {
  const dimensions = IMAGE_DIMENSIONS[src];

  return (
    <img
      {...props}
      src={src}
      alt={alt}
      width={dimensions?.width}
      height={dimensions?.height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
