import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockTwoThirtyIconLight as ClockTwoThirtyIconLightClassic, ClockTwoThirtyIconRegular as ClockTwoThirtyIconRegularClassic, ClockTwoThirtyIconSolid as ClockTwoThirtyIconSolidClassic, ClockTwoThirtyIconThin as ClockTwoThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockTwoThirtyIconDefault as ClockTwoThirtyIconDefaultDuotone, ClockTwoThirtyIconLight as ClockTwoThirtyIconLightDuotone, ClockTwoThirtyIconRegular as ClockTwoThirtyIconRegularDuotone, ClockTwoThirtyIconThin as ClockTwoThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockTwoThirtyIconLight as ClockTwoThirtyIconLightSharp, ClockTwoThirtyIconRegular as ClockTwoThirtyIconRegularSharp, ClockTwoThirtyIconSolid as ClockTwoThirtyIconSolidSharp, ClockTwoThirtyIconThin as ClockTwoThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockTwoThirtyIconLight as ClockTwoThirtyIconLightSharpDuotone, ClockTwoThirtyIconRegular as ClockTwoThirtyIconRegularSharpDuotone, ClockTwoThirtyIconSolid as ClockTwoThirtyIconSolidSharpDuotone, ClockTwoThirtyIconThin as ClockTwoThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockTwoThirtyIconLightClassic,
    "regular": ClockTwoThirtyIconRegularClassic,
    "solid": ClockTwoThirtyIconSolidClassic,
    "thin": ClockTwoThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockTwoThirtyIconDefaultDuotone,
    "light": ClockTwoThirtyIconLightDuotone,
    "regular": ClockTwoThirtyIconRegularDuotone,
    "thin": ClockTwoThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockTwoThirtyIconLightSharp,
    "regular": ClockTwoThirtyIconRegularSharp,
    "solid": ClockTwoThirtyIconSolidSharp,
    "thin": ClockTwoThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockTwoThirtyIconLightSharpDuotone,
    "regular": ClockTwoThirtyIconRegularSharpDuotone,
    "solid": ClockTwoThirtyIconSolidSharpDuotone,
    "thin": ClockTwoThirtyIconThinSharpDuotone,
  },
};

export const ClockTwoThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
