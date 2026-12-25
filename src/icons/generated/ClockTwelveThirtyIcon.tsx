import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockTwelveThirtyIconLight as ClockTwelveThirtyIconLightClassic, ClockTwelveThirtyIconRegular as ClockTwelveThirtyIconRegularClassic, ClockTwelveThirtyIconSolid as ClockTwelveThirtyIconSolidClassic, ClockTwelveThirtyIconThin as ClockTwelveThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockTwelveThirtyIconDefault as ClockTwelveThirtyIconDefaultDuotone, ClockTwelveThirtyIconLight as ClockTwelveThirtyIconLightDuotone, ClockTwelveThirtyIconRegular as ClockTwelveThirtyIconRegularDuotone, ClockTwelveThirtyIconThin as ClockTwelveThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockTwelveThirtyIconLight as ClockTwelveThirtyIconLightSharp, ClockTwelveThirtyIconRegular as ClockTwelveThirtyIconRegularSharp, ClockTwelveThirtyIconSolid as ClockTwelveThirtyIconSolidSharp, ClockTwelveThirtyIconThin as ClockTwelveThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockTwelveThirtyIconLight as ClockTwelveThirtyIconLightSharpDuotone, ClockTwelveThirtyIconRegular as ClockTwelveThirtyIconRegularSharpDuotone, ClockTwelveThirtyIconSolid as ClockTwelveThirtyIconSolidSharpDuotone, ClockTwelveThirtyIconThin as ClockTwelveThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockTwelveThirtyIconLightClassic,
    "regular": ClockTwelveThirtyIconRegularClassic,
    "solid": ClockTwelveThirtyIconSolidClassic,
    "thin": ClockTwelveThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockTwelveThirtyIconDefaultDuotone,
    "light": ClockTwelveThirtyIconLightDuotone,
    "regular": ClockTwelveThirtyIconRegularDuotone,
    "thin": ClockTwelveThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockTwelveThirtyIconLightSharp,
    "regular": ClockTwelveThirtyIconRegularSharp,
    "solid": ClockTwelveThirtyIconSolidSharp,
    "thin": ClockTwelveThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockTwelveThirtyIconLightSharpDuotone,
    "regular": ClockTwelveThirtyIconRegularSharpDuotone,
    "solid": ClockTwelveThirtyIconSolidSharpDuotone,
    "thin": ClockTwelveThirtyIconThinSharpDuotone,
  },
};

export const ClockTwelveThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
