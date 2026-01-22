"use client"

import NextImage from "next/image"
import { cn } from "@/lib/utils"
import type { ImageComponentProps } from "./types"

const Image = ({
  src,
  alt,
  className,
  fill,
  width,
  height,
  ...props
}: ImageComponentProps) => {
  // When fill is true, exclude width and height as they're incompatible with Next.js Image
  // When fill is false/undefined, include width and height if provided
  const imageProps = fill
    ? { fill, ...props } // Exclude width and height when fill is used
    : { ...props, ...(width !== undefined && { width }), ...(height !== undefined && { height }) } // Include width/height only if provided

  return (
    <NextImage
      src={src}
      alt={alt}
      className={cn(className)}
      {...imageProps}
    />
  )
}

Image.displayName = "Image"

export default Image
