import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandPointRibbonIconLight as HandPointRibbonIconLightClassic, HandPointRibbonIconRegular as HandPointRibbonIconRegularClassic, HandPointRibbonIconSolid as HandPointRibbonIconSolidClassic, HandPointRibbonIconThin as HandPointRibbonIconThinClassic } from "../static/classic/h.js";
import { HandPointRibbonIconDefault as HandPointRibbonIconDefaultDuotone, HandPointRibbonIconLight as HandPointRibbonIconLightDuotone, HandPointRibbonIconRegular as HandPointRibbonIconRegularDuotone, HandPointRibbonIconThin as HandPointRibbonIconThinDuotone } from "../static/duotone/h.js";
import { HandPointRibbonIconLight as HandPointRibbonIconLightSharp, HandPointRibbonIconRegular as HandPointRibbonIconRegularSharp, HandPointRibbonIconSolid as HandPointRibbonIconSolidSharp, HandPointRibbonIconThin as HandPointRibbonIconThinSharp } from "../static/sharp/h.js";
import { HandPointRibbonIconLight as HandPointRibbonIconLightSharpDuotone, HandPointRibbonIconRegular as HandPointRibbonIconRegularSharpDuotone, HandPointRibbonIconSolid as HandPointRibbonIconSolidSharpDuotone, HandPointRibbonIconThin as HandPointRibbonIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandPointRibbonIconLightClassic,
    "regular": HandPointRibbonIconRegularClassic,
    "solid": HandPointRibbonIconSolidClassic,
    "thin": HandPointRibbonIconThinClassic,
  },
  "duotone": {
    "default": HandPointRibbonIconDefaultDuotone,
    "light": HandPointRibbonIconLightDuotone,
    "regular": HandPointRibbonIconRegularDuotone,
    "thin": HandPointRibbonIconThinDuotone,
  },
  "sharp": {
    "light": HandPointRibbonIconLightSharp,
    "regular": HandPointRibbonIconRegularSharp,
    "solid": HandPointRibbonIconSolidSharp,
    "thin": HandPointRibbonIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandPointRibbonIconLightSharpDuotone,
    "regular": HandPointRibbonIconRegularSharpDuotone,
    "solid": HandPointRibbonIconSolidSharpDuotone,
    "thin": HandPointRibbonIconThinSharpDuotone,
  },
};

export const HandPointRibbonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
