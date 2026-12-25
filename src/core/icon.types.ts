import type { SVGProps } from "react";

export type IconStyle =
  | "brands"
  | "chisel"
  | "classic"
  | "duotone"
  | "etch"
  | "graphite"
  | "jelly"
  | "mosaic"
  | "notdog"
  | "pixel"
  | "sharp"
  | "sharp-duotone"
  | "slab"
  | "thumbprint"
  | "utility"
  | "vellum"
  | "whiteboard";

export type IconVariant =
  | "default"
  | "regular"
  | "light"
  | "solid"
  | "thin"
  | "duo-regular"
  | "fill-regular"
  | "duo-solid"
  | "press-duo-regular"
  | "press-regular"
  | "duo-semibold"
  | "fill-semibold"
  | "semibold";

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
  iconStyle?: IconStyle;
  variant?: IconVariant;
  title?: string;
}

/** SVG props for an icon whose style and variant are fixed by its import path. */
export type StaticIconProps = Omit<IconProps, "iconStyle" | "variant">;
