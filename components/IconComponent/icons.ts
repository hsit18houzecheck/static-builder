import React from "react";
import {
  MdArrowOutward,
  MdPlayCircleOutline,
  MdArrowForward,
  MdArrowBack,
  MdCheck,
  MdInfoOutline,
  MdOutlineSearch,
} from "react-icons/md";
import { IoCloseSharp } from "react-icons/io5";
import { BsClock } from "react-icons/bs";

/**
 * Select list of icons exported from IconComponent
 * These icons are available for use throughout the application
 */
export {
  MdArrowOutward,
  MdPlayCircleOutline,
  MdArrowForward,
  MdArrowBack,
  MdCheck,
  MdInfoOutline,
  MdOutlineSearch,
  IoCloseSharp,
  BsClock,
};

/**
 * Predefined list of icon names as strings
 * Used in schema for validation and Builder.io dropdown
 */
export const ICON_NAMES = [
  "MdArrowOutward",
  "MdPlayCircleOutline",
  "MdArrowForward",
  "MdArrowBack",
  "MdCheck",
  "MdInfoOutline",
  "MdOutlineSearch",
  "IoCloseSharp",
  "BsClock",
] as const;

/**
 * Type for icon names
 */
export type IconName = (typeof ICON_NAMES)[number];

/**
 * Icon map for utility functions
 * Maps icon names to their React components
 */
export const ICON_MAP: Record<
  IconName,
  React.ComponentType<{
    className?: string;
    size?: number;
    color?: string;
    strokeWidth?: number;
    style?: React.CSSProperties;
    "aria-label"?: string;
  }>
> = {
  MdArrowOutward,
  MdPlayCircleOutline,
  MdArrowForward,
  MdArrowBack,
  MdCheck,
  MdInfoOutline,
  MdOutlineSearch,
  IoCloseSharp,
  BsClock,
};

/**
 * Get icon component by name
 * @param name - Icon name from the predefined list
 * @returns Icon component or undefined if not found
 */
export function getIconByName(
  name: IconName
): React.ComponentType<{
  className?: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: React.CSSProperties;
  "aria-label"?: string;
}> | undefined {
  return ICON_MAP[name];
}

/**
 * Check if an icon name exists in the predefined list
 * @param name - Icon name to check
 * @returns True if the icon exists, false otherwise
 */
export function isValidIconName(name: string): name is IconName {
  return ICON_NAMES.includes(name as IconName);
}

/**
 * Render an icon by name with optional props
 * @param name - Icon name from the predefined list
 * @param props - Optional props for the icon (className, size, color, aria-label)
 * @returns React element or null if icon not found
 */
export function renderIcon(
  name: IconName,
  props?: {
    className?: string;
    size?: number;
    color?: string;
    "aria-label"?: string;
  }
): React.ReactElement | null {
  const IconComponent = getIconByName(name);

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in predefined icon list`);
    return null;
  }

  return React.createElement(IconComponent, props || {});
}
