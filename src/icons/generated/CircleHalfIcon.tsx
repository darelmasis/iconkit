import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleHalfIconRegular as CircleHalfIconRegularChisel } from "../static/chisel/c.js";
import { CircleHalfIconLight as CircleHalfIconLightClassic, CircleHalfIconRegular as CircleHalfIconRegularClassic, CircleHalfIconSolid as CircleHalfIconSolidClassic, CircleHalfIconThin as CircleHalfIconThinClassic } from "../static/classic/c.js";
import { CircleHalfIconDefault as CircleHalfIconDefaultDuotone, CircleHalfIconLight as CircleHalfIconLightDuotone, CircleHalfIconRegular as CircleHalfIconRegularDuotone, CircleHalfIconThin as CircleHalfIconThinDuotone } from "../static/duotone/c.js";
import { CircleHalfIconThin as CircleHalfIconThinGraphite } from "../static/graphite/c.js";
import { CircleHalfIconRegular as CircleHalfIconRegularPixel } from "../static/pixel/c.js";
import { CircleHalfIconLight as CircleHalfIconLightSharp, CircleHalfIconRegular as CircleHalfIconRegularSharp, CircleHalfIconSolid as CircleHalfIconSolidSharp, CircleHalfIconThin as CircleHalfIconThinSharp } from "../static/sharp/c.js";
import { CircleHalfIconLight as CircleHalfIconLightSharpDuotone, CircleHalfIconRegular as CircleHalfIconRegularSharpDuotone, CircleHalfIconSolid as CircleHalfIconSolidSharpDuotone, CircleHalfIconThin as CircleHalfIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CircleHalfIconRegularChisel,
  },
  "classic": {
    "light": CircleHalfIconLightClassic,
    "regular": CircleHalfIconRegularClassic,
    "solid": CircleHalfIconSolidClassic,
    "thin": CircleHalfIconThinClassic,
  },
  "duotone": {
    "default": CircleHalfIconDefaultDuotone,
    "light": CircleHalfIconLightDuotone,
    "regular": CircleHalfIconRegularDuotone,
    "thin": CircleHalfIconThinDuotone,
  },
  "graphite": {
    "thin": CircleHalfIconThinGraphite,
  },
  "pixel": {
    "regular": CircleHalfIconRegularPixel,
  },
  "sharp": {
    "light": CircleHalfIconLightSharp,
    "regular": CircleHalfIconRegularSharp,
    "solid": CircleHalfIconSolidSharp,
    "thin": CircleHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleHalfIconLightSharpDuotone,
    "regular": CircleHalfIconRegularSharpDuotone,
    "solid": CircleHalfIconSolidSharpDuotone,
    "thin": CircleHalfIconThinSharpDuotone,
  },
};

export const CircleHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
