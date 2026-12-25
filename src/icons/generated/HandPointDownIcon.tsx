import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandPointDownIconLight as HandPointDownIconLightClassic, HandPointDownIconRegular as HandPointDownIconRegularClassic, HandPointDownIconSolid as HandPointDownIconSolidClassic, HandPointDownIconThin as HandPointDownIconThinClassic } from "../static/classic/h.js";
import { HandPointDownIconDefault as HandPointDownIconDefaultDuotone, HandPointDownIconLight as HandPointDownIconLightDuotone, HandPointDownIconRegular as HandPointDownIconRegularDuotone, HandPointDownIconThin as HandPointDownIconThinDuotone } from "../static/duotone/h.js";
import { HandPointDownIconRegular as HandPointDownIconRegularPixel } from "../static/pixel/h.js";
import { HandPointDownIconLight as HandPointDownIconLightSharp, HandPointDownIconRegular as HandPointDownIconRegularSharp, HandPointDownIconSolid as HandPointDownIconSolidSharp, HandPointDownIconThin as HandPointDownIconThinSharp } from "../static/sharp/h.js";
import { HandPointDownIconLight as HandPointDownIconLightSharpDuotone, HandPointDownIconRegular as HandPointDownIconRegularSharpDuotone, HandPointDownIconSolid as HandPointDownIconSolidSharpDuotone, HandPointDownIconThin as HandPointDownIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandPointDownIconLightClassic,
    "regular": HandPointDownIconRegularClassic,
    "solid": HandPointDownIconSolidClassic,
    "thin": HandPointDownIconThinClassic,
  },
  "duotone": {
    "default": HandPointDownIconDefaultDuotone,
    "light": HandPointDownIconLightDuotone,
    "regular": HandPointDownIconRegularDuotone,
    "thin": HandPointDownIconThinDuotone,
  },
  "pixel": {
    "regular": HandPointDownIconRegularPixel,
  },
  "sharp": {
    "light": HandPointDownIconLightSharp,
    "regular": HandPointDownIconRegularSharp,
    "solid": HandPointDownIconSolidSharp,
    "thin": HandPointDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandPointDownIconLightSharpDuotone,
    "regular": HandPointDownIconRegularSharpDuotone,
    "solid": HandPointDownIconSolidSharpDuotone,
    "thin": HandPointDownIconThinSharpDuotone,
  },
};

export const HandPointDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
