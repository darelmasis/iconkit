import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockFiveIconLight as ClockFiveIconLightClassic, ClockFiveIconRegular as ClockFiveIconRegularClassic, ClockFiveIconSolid as ClockFiveIconSolidClassic, ClockFiveIconThin as ClockFiveIconThinClassic } from "../static/classic/c.js";
import { ClockFiveIconDefault as ClockFiveIconDefaultDuotone, ClockFiveIconLight as ClockFiveIconLightDuotone, ClockFiveIconRegular as ClockFiveIconRegularDuotone, ClockFiveIconThin as ClockFiveIconThinDuotone } from "../static/duotone/c.js";
import { ClockFiveIconLight as ClockFiveIconLightSharp, ClockFiveIconRegular as ClockFiveIconRegularSharp, ClockFiveIconSolid as ClockFiveIconSolidSharp, ClockFiveIconThin as ClockFiveIconThinSharp } from "../static/sharp/c.js";
import { ClockFiveIconLight as ClockFiveIconLightSharpDuotone, ClockFiveIconRegular as ClockFiveIconRegularSharpDuotone, ClockFiveIconSolid as ClockFiveIconSolidSharpDuotone, ClockFiveIconThin as ClockFiveIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockFiveIconLightClassic,
    "regular": ClockFiveIconRegularClassic,
    "solid": ClockFiveIconSolidClassic,
    "thin": ClockFiveIconThinClassic,
  },
  "duotone": {
    "default": ClockFiveIconDefaultDuotone,
    "light": ClockFiveIconLightDuotone,
    "regular": ClockFiveIconRegularDuotone,
    "thin": ClockFiveIconThinDuotone,
  },
  "sharp": {
    "light": ClockFiveIconLightSharp,
    "regular": ClockFiveIconRegularSharp,
    "solid": ClockFiveIconSolidSharp,
    "thin": ClockFiveIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockFiveIconLightSharpDuotone,
    "regular": ClockFiveIconRegularSharpDuotone,
    "solid": ClockFiveIconSolidSharpDuotone,
    "thin": ClockFiveIconThinSharpDuotone,
  },
};

export const ClockFiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
