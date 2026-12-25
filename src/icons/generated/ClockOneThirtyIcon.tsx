import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockOneThirtyIconLight as ClockOneThirtyIconLightClassic, ClockOneThirtyIconRegular as ClockOneThirtyIconRegularClassic, ClockOneThirtyIconSolid as ClockOneThirtyIconSolidClassic, ClockOneThirtyIconThin as ClockOneThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockOneThirtyIconDefault as ClockOneThirtyIconDefaultDuotone, ClockOneThirtyIconLight as ClockOneThirtyIconLightDuotone, ClockOneThirtyIconRegular as ClockOneThirtyIconRegularDuotone, ClockOneThirtyIconThin as ClockOneThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockOneThirtyIconLight as ClockOneThirtyIconLightSharp, ClockOneThirtyIconRegular as ClockOneThirtyIconRegularSharp, ClockOneThirtyIconSolid as ClockOneThirtyIconSolidSharp, ClockOneThirtyIconThin as ClockOneThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockOneThirtyIconLight as ClockOneThirtyIconLightSharpDuotone, ClockOneThirtyIconRegular as ClockOneThirtyIconRegularSharpDuotone, ClockOneThirtyIconSolid as ClockOneThirtyIconSolidSharpDuotone, ClockOneThirtyIconThin as ClockOneThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockOneThirtyIconLightClassic,
    "regular": ClockOneThirtyIconRegularClassic,
    "solid": ClockOneThirtyIconSolidClassic,
    "thin": ClockOneThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockOneThirtyIconDefaultDuotone,
    "light": ClockOneThirtyIconLightDuotone,
    "regular": ClockOneThirtyIconRegularDuotone,
    "thin": ClockOneThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockOneThirtyIconLightSharp,
    "regular": ClockOneThirtyIconRegularSharp,
    "solid": ClockOneThirtyIconSolidSharp,
    "thin": ClockOneThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockOneThirtyIconLightSharpDuotone,
    "regular": ClockOneThirtyIconRegularSharpDuotone,
    "solid": ClockOneThirtyIconSolidSharpDuotone,
    "thin": ClockOneThirtyIconThinSharpDuotone,
  },
};

export const ClockOneThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
