import type { ImageProps as NextImageProps } from "next/image"

/**
 * Extended Image props that support both Next.js Image and standard img attributes
 * All Next.js Image props are supported, plus additional customization options
 */
export type ImageComponentProps = Omit<NextImageProps, "src" | "alt"> & {
  /**
   * Image source URL or path
   */
  src: string
  /**
   * Alternative text for the image (required for accessibility)
   */
  alt: string
  /**
   * Custom CSS classes
   */
  className?: string
}
