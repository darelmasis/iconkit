import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandBackPointRibbonIconLight as HandBackPointRibbonIconLightClassic, HandBackPointRibbonIconRegular as HandBackPointRibbonIconRegularClassic, HandBackPointRibbonIconSolid as HandBackPointRibbonIconSolidClassic, HandBackPointRibbonIconThin as HandBackPointRibbonIconThinClassic } from "../static/classic/h.js";
import { HandBackPointRibbonIconDefault as HandBackPointRibbonIconDefaultDuotone, HandBackPointRibbonIconLight as HandBackPointRibbonIconLightDuotone, HandBackPointRibbonIconRegular as HandBackPointRibbonIconRegularDuotone, HandBackPointRibbonIconThin as HandBackPointRibbonIconThinDuotone } from "../static/duotone/h.js";
import { HandBackPointRibbonIconLight as HandBackPointRibbonIconLightSharp, HandBackPointRibbonIconRegular as HandBackPointRibbonIconRegularSharp, HandBackPointRibbonIconSolid as HandBackPointRibbonIconSolidSharp, HandBackPointRibbonIconThin as HandBackPointRibbonIconThinSharp } from "../static/sharp/h.js";
import { HandBackPointRibbonIconLight as HandBackPointRibbonIconLightSharpDuotone, HandBackPointRibbonIconRegular as HandBackPointRibbonIconRegularSharpDuotone, HandBackPointRibbonIconSolid as HandBackPointRibbonIconSolidSharpDuotone, HandBackPointRibbonIconThin as HandBackPointRibbonIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandBackPointRibbonIconLightClassic,
    "regular": HandBackPointRibbonIconRegularClassic,
    "solid": HandBackPointRibbonIconSolidClassic,
    "thin": HandBackPointRibbonIconThinClassic,
  },
  "duotone": {
    "default": HandBackPointRibbonIconDefaultDuotone,
    "light": HandBackPointRibbonIconLightDuotone,
    "regular": HandBackPointRibbonIconRegularDuotone,
    "thin": HandBackPointRibbonIconThinDuotone,
  },
  "sharp": {
    "light": HandBackPointRibbonIconLightSharp,
    "regular": HandBackPointRibbonIconRegularSharp,
    "solid": HandBackPointRibbonIconSolidSharp,
    "thin": HandBackPointRibbonIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandBackPointRibbonIconLightSharpDuotone,
    "regular": HandBackPointRibbonIconRegularSharpDuotone,
    "solid": HandBackPointRibbonIconSolidSharpDuotone,
    "thin": HandBackPointRibbonIconThinSharpDuotone,
  },
};

export const HandBackPointRibbonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
