import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingStarIconLight as HandHoldingStarIconLightClassic, HandHoldingStarIconRegular as HandHoldingStarIconRegularClassic, HandHoldingStarIconSolid as HandHoldingStarIconSolidClassic, HandHoldingStarIconThin as HandHoldingStarIconThinClassic } from "../static/classic/h.js";
import { HandHoldingStarIconDefault as HandHoldingStarIconDefaultDuotone, HandHoldingStarIconLight as HandHoldingStarIconLightDuotone, HandHoldingStarIconRegular as HandHoldingStarIconRegularDuotone, HandHoldingStarIconThin as HandHoldingStarIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingStarIconLight as HandHoldingStarIconLightSharp, HandHoldingStarIconRegular as HandHoldingStarIconRegularSharp, HandHoldingStarIconSolid as HandHoldingStarIconSolidSharp, HandHoldingStarIconThin as HandHoldingStarIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingStarIconLight as HandHoldingStarIconLightSharpDuotone, HandHoldingStarIconRegular as HandHoldingStarIconRegularSharpDuotone, HandHoldingStarIconSolid as HandHoldingStarIconSolidSharpDuotone, HandHoldingStarIconThin as HandHoldingStarIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingStarIconLightClassic,
    "regular": HandHoldingStarIconRegularClassic,
    "solid": HandHoldingStarIconSolidClassic,
    "thin": HandHoldingStarIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingStarIconDefaultDuotone,
    "light": HandHoldingStarIconLightDuotone,
    "regular": HandHoldingStarIconRegularDuotone,
    "thin": HandHoldingStarIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingStarIconLightSharp,
    "regular": HandHoldingStarIconRegularSharp,
    "solid": HandHoldingStarIconSolidSharp,
    "thin": HandHoldingStarIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingStarIconLightSharpDuotone,
    "regular": HandHoldingStarIconRegularSharpDuotone,
    "solid": HandHoldingStarIconSolidSharpDuotone,
    "thin": HandHoldingStarIconThinSharpDuotone,
  },
};

export const HandHoldingStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
