import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandPointLeftIconLight as HandPointLeftIconLightClassic, HandPointLeftIconRegular as HandPointLeftIconRegularClassic, HandPointLeftIconSolid as HandPointLeftIconSolidClassic, HandPointLeftIconThin as HandPointLeftIconThinClassic } from "../static/classic/h.js";
import { HandPointLeftIconDefault as HandPointLeftIconDefaultDuotone, HandPointLeftIconLight as HandPointLeftIconLightDuotone, HandPointLeftIconRegular as HandPointLeftIconRegularDuotone, HandPointLeftIconThin as HandPointLeftIconThinDuotone } from "../static/duotone/h.js";
import { HandPointLeftIconRegular as HandPointLeftIconRegularPixel } from "../static/pixel/h.js";
import { HandPointLeftIconLight as HandPointLeftIconLightSharp, HandPointLeftIconRegular as HandPointLeftIconRegularSharp, HandPointLeftIconSolid as HandPointLeftIconSolidSharp, HandPointLeftIconThin as HandPointLeftIconThinSharp } from "../static/sharp/h.js";
import { HandPointLeftIconLight as HandPointLeftIconLightSharpDuotone, HandPointLeftIconRegular as HandPointLeftIconRegularSharpDuotone, HandPointLeftIconSolid as HandPointLeftIconSolidSharpDuotone, HandPointLeftIconThin as HandPointLeftIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandPointLeftIconLightClassic,
    "regular": HandPointLeftIconRegularClassic,
    "solid": HandPointLeftIconSolidClassic,
    "thin": HandPointLeftIconThinClassic,
  },
  "duotone": {
    "default": HandPointLeftIconDefaultDuotone,
    "light": HandPointLeftIconLightDuotone,
    "regular": HandPointLeftIconRegularDuotone,
    "thin": HandPointLeftIconThinDuotone,
  },
  "pixel": {
    "regular": HandPointLeftIconRegularPixel,
  },
  "sharp": {
    "light": HandPointLeftIconLightSharp,
    "regular": HandPointLeftIconRegularSharp,
    "solid": HandPointLeftIconSolidSharp,
    "thin": HandPointLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandPointLeftIconLightSharpDuotone,
    "regular": HandPointLeftIconRegularSharpDuotone,
    "solid": HandPointLeftIconSolidSharpDuotone,
    "thin": HandPointLeftIconThinSharpDuotone,
  },
};

export const HandPointLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
