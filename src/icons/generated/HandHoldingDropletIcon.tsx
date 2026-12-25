import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingDropletIconLight as HandHoldingDropletIconLightClassic, HandHoldingDropletIconRegular as HandHoldingDropletIconRegularClassic, HandHoldingDropletIconSolid as HandHoldingDropletIconSolidClassic, HandHoldingDropletIconThin as HandHoldingDropletIconThinClassic } from "../static/classic/h.js";
import { HandHoldingDropletIconDefault as HandHoldingDropletIconDefaultDuotone, HandHoldingDropletIconLight as HandHoldingDropletIconLightDuotone, HandHoldingDropletIconRegular as HandHoldingDropletIconRegularDuotone, HandHoldingDropletIconThin as HandHoldingDropletIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingDropletIconLight as HandHoldingDropletIconLightSharp, HandHoldingDropletIconRegular as HandHoldingDropletIconRegularSharp, HandHoldingDropletIconSolid as HandHoldingDropletIconSolidSharp, HandHoldingDropletIconThin as HandHoldingDropletIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingDropletIconLight as HandHoldingDropletIconLightSharpDuotone, HandHoldingDropletIconRegular as HandHoldingDropletIconRegularSharpDuotone, HandHoldingDropletIconSolid as HandHoldingDropletIconSolidSharpDuotone, HandHoldingDropletIconThin as HandHoldingDropletIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingDropletIconLightClassic,
    "regular": HandHoldingDropletIconRegularClassic,
    "solid": HandHoldingDropletIconSolidClassic,
    "thin": HandHoldingDropletIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingDropletIconDefaultDuotone,
    "light": HandHoldingDropletIconLightDuotone,
    "regular": HandHoldingDropletIconRegularDuotone,
    "thin": HandHoldingDropletIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingDropletIconLightSharp,
    "regular": HandHoldingDropletIconRegularSharp,
    "solid": HandHoldingDropletIconSolidSharp,
    "thin": HandHoldingDropletIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingDropletIconLightSharpDuotone,
    "regular": HandHoldingDropletIconRegularSharpDuotone,
    "solid": HandHoldingDropletIconSolidSharpDuotone,
    "thin": HandHoldingDropletIconThinSharpDuotone,
  },
};

export const HandHoldingDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
