import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockTwelveIconLight as ClockTwelveIconLightClassic, ClockTwelveIconRegular as ClockTwelveIconRegularClassic, ClockTwelveIconSolid as ClockTwelveIconSolidClassic, ClockTwelveIconThin as ClockTwelveIconThinClassic } from "../static/classic/c.js";
import { ClockTwelveIconDefault as ClockTwelveIconDefaultDuotone, ClockTwelveIconLight as ClockTwelveIconLightDuotone, ClockTwelveIconRegular as ClockTwelveIconRegularDuotone, ClockTwelveIconThin as ClockTwelveIconThinDuotone } from "../static/duotone/c.js";
import { ClockTwelveIconLight as ClockTwelveIconLightSharp, ClockTwelveIconRegular as ClockTwelveIconRegularSharp, ClockTwelveIconSolid as ClockTwelveIconSolidSharp, ClockTwelveIconThin as ClockTwelveIconThinSharp } from "../static/sharp/c.js";
import { ClockTwelveIconLight as ClockTwelveIconLightSharpDuotone, ClockTwelveIconRegular as ClockTwelveIconRegularSharpDuotone, ClockTwelveIconSolid as ClockTwelveIconSolidSharpDuotone, ClockTwelveIconThin as ClockTwelveIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockTwelveIconLightClassic,
    "regular": ClockTwelveIconRegularClassic,
    "solid": ClockTwelveIconSolidClassic,
    "thin": ClockTwelveIconThinClassic,
  },
  "duotone": {
    "default": ClockTwelveIconDefaultDuotone,
    "light": ClockTwelveIconLightDuotone,
    "regular": ClockTwelveIconRegularDuotone,
    "thin": ClockTwelveIconThinDuotone,
  },
  "sharp": {
    "light": ClockTwelveIconLightSharp,
    "regular": ClockTwelveIconRegularSharp,
    "solid": ClockTwelveIconSolidSharp,
    "thin": ClockTwelveIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockTwelveIconLightSharpDuotone,
    "regular": ClockTwelveIconRegularSharpDuotone,
    "solid": ClockTwelveIconSolidSharpDuotone,
    "thin": ClockTwelveIconThinSharpDuotone,
  },
};

export const ClockTwelveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
