import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockSixThirtyIconLight as ClockSixThirtyIconLightClassic, ClockSixThirtyIconRegular as ClockSixThirtyIconRegularClassic, ClockSixThirtyIconSolid as ClockSixThirtyIconSolidClassic, ClockSixThirtyIconThin as ClockSixThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockSixThirtyIconDefault as ClockSixThirtyIconDefaultDuotone, ClockSixThirtyIconLight as ClockSixThirtyIconLightDuotone, ClockSixThirtyIconRegular as ClockSixThirtyIconRegularDuotone, ClockSixThirtyIconThin as ClockSixThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockSixThirtyIconLight as ClockSixThirtyIconLightSharp, ClockSixThirtyIconRegular as ClockSixThirtyIconRegularSharp, ClockSixThirtyIconSolid as ClockSixThirtyIconSolidSharp, ClockSixThirtyIconThin as ClockSixThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockSixThirtyIconLight as ClockSixThirtyIconLightSharpDuotone, ClockSixThirtyIconRegular as ClockSixThirtyIconRegularSharpDuotone, ClockSixThirtyIconSolid as ClockSixThirtyIconSolidSharpDuotone, ClockSixThirtyIconThin as ClockSixThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockSixThirtyIconLightClassic,
    "regular": ClockSixThirtyIconRegularClassic,
    "solid": ClockSixThirtyIconSolidClassic,
    "thin": ClockSixThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockSixThirtyIconDefaultDuotone,
    "light": ClockSixThirtyIconLightDuotone,
    "regular": ClockSixThirtyIconRegularDuotone,
    "thin": ClockSixThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockSixThirtyIconLightSharp,
    "regular": ClockSixThirtyIconRegularSharp,
    "solid": ClockSixThirtyIconSolidSharp,
    "thin": ClockSixThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockSixThirtyIconLightSharpDuotone,
    "regular": ClockSixThirtyIconRegularSharpDuotone,
    "solid": ClockSixThirtyIconSolidSharpDuotone,
    "thin": ClockSixThirtyIconThinSharpDuotone,
  },
};

export const ClockSixThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
