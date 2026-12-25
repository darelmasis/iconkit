import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandPointRightIconLight as HandPointRightIconLightClassic, HandPointRightIconRegular as HandPointRightIconRegularClassic, HandPointRightIconSolid as HandPointRightIconSolidClassic, HandPointRightIconThin as HandPointRightIconThinClassic } from "../static/classic/h.js";
import { HandPointRightIconDefault as HandPointRightIconDefaultDuotone, HandPointRightIconLight as HandPointRightIconLightDuotone, HandPointRightIconRegular as HandPointRightIconRegularDuotone, HandPointRightIconThin as HandPointRightIconThinDuotone } from "../static/duotone/h.js";
import { HandPointRightIconRegular as HandPointRightIconRegularPixel } from "../static/pixel/h.js";
import { HandPointRightIconLight as HandPointRightIconLightSharp, HandPointRightIconRegular as HandPointRightIconRegularSharp, HandPointRightIconSolid as HandPointRightIconSolidSharp, HandPointRightIconThin as HandPointRightIconThinSharp } from "../static/sharp/h.js";
import { HandPointRightIconLight as HandPointRightIconLightSharpDuotone, HandPointRightIconRegular as HandPointRightIconRegularSharpDuotone, HandPointRightIconSolid as HandPointRightIconSolidSharpDuotone, HandPointRightIconThin as HandPointRightIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandPointRightIconLightClassic,
    "regular": HandPointRightIconRegularClassic,
    "solid": HandPointRightIconSolidClassic,
    "thin": HandPointRightIconThinClassic,
  },
  "duotone": {
    "default": HandPointRightIconDefaultDuotone,
    "light": HandPointRightIconLightDuotone,
    "regular": HandPointRightIconRegularDuotone,
    "thin": HandPointRightIconThinDuotone,
  },
  "pixel": {
    "regular": HandPointRightIconRegularPixel,
  },
  "sharp": {
    "light": HandPointRightIconLightSharp,
    "regular": HandPointRightIconRegularSharp,
    "solid": HandPointRightIconSolidSharp,
    "thin": HandPointRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandPointRightIconLightSharpDuotone,
    "regular": HandPointRightIconRegularSharpDuotone,
    "solid": HandPointRightIconSolidSharpDuotone,
    "thin": HandPointRightIconThinSharpDuotone,
  },
};

export const HandPointRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
