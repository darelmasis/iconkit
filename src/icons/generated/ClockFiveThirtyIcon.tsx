import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockFiveThirtyIconLight as ClockFiveThirtyIconLightClassic, ClockFiveThirtyIconRegular as ClockFiveThirtyIconRegularClassic, ClockFiveThirtyIconSolid as ClockFiveThirtyIconSolidClassic, ClockFiveThirtyIconThin as ClockFiveThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockFiveThirtyIconDefault as ClockFiveThirtyIconDefaultDuotone, ClockFiveThirtyIconLight as ClockFiveThirtyIconLightDuotone, ClockFiveThirtyIconRegular as ClockFiveThirtyIconRegularDuotone, ClockFiveThirtyIconThin as ClockFiveThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockFiveThirtyIconLight as ClockFiveThirtyIconLightSharp, ClockFiveThirtyIconRegular as ClockFiveThirtyIconRegularSharp, ClockFiveThirtyIconSolid as ClockFiveThirtyIconSolidSharp, ClockFiveThirtyIconThin as ClockFiveThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockFiveThirtyIconLight as ClockFiveThirtyIconLightSharpDuotone, ClockFiveThirtyIconRegular as ClockFiveThirtyIconRegularSharpDuotone, ClockFiveThirtyIconSolid as ClockFiveThirtyIconSolidSharpDuotone, ClockFiveThirtyIconThin as ClockFiveThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockFiveThirtyIconLightClassic,
    "regular": ClockFiveThirtyIconRegularClassic,
    "solid": ClockFiveThirtyIconSolidClassic,
    "thin": ClockFiveThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockFiveThirtyIconDefaultDuotone,
    "light": ClockFiveThirtyIconLightDuotone,
    "regular": ClockFiveThirtyIconRegularDuotone,
    "thin": ClockFiveThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockFiveThirtyIconLightSharp,
    "regular": ClockFiveThirtyIconRegularSharp,
    "solid": ClockFiveThirtyIconSolidSharp,
    "thin": ClockFiveThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockFiveThirtyIconLightSharpDuotone,
    "regular": ClockFiveThirtyIconRegularSharpDuotone,
    "solid": ClockFiveThirtyIconSolidSharpDuotone,
    "thin": ClockFiveThirtyIconThinSharpDuotone,
  },
};

export const ClockFiveThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
