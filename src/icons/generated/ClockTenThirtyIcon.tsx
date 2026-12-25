import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockTenThirtyIconLight as ClockTenThirtyIconLightClassic, ClockTenThirtyIconRegular as ClockTenThirtyIconRegularClassic, ClockTenThirtyIconSolid as ClockTenThirtyIconSolidClassic, ClockTenThirtyIconThin as ClockTenThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockTenThirtyIconDefault as ClockTenThirtyIconDefaultDuotone, ClockTenThirtyIconLight as ClockTenThirtyIconLightDuotone, ClockTenThirtyIconRegular as ClockTenThirtyIconRegularDuotone, ClockTenThirtyIconThin as ClockTenThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockTenThirtyIconLight as ClockTenThirtyIconLightSharp, ClockTenThirtyIconRegular as ClockTenThirtyIconRegularSharp, ClockTenThirtyIconSolid as ClockTenThirtyIconSolidSharp, ClockTenThirtyIconThin as ClockTenThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockTenThirtyIconLight as ClockTenThirtyIconLightSharpDuotone, ClockTenThirtyIconRegular as ClockTenThirtyIconRegularSharpDuotone, ClockTenThirtyIconSolid as ClockTenThirtyIconSolidSharpDuotone, ClockTenThirtyIconThin as ClockTenThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockTenThirtyIconLightClassic,
    "regular": ClockTenThirtyIconRegularClassic,
    "solid": ClockTenThirtyIconSolidClassic,
    "thin": ClockTenThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockTenThirtyIconDefaultDuotone,
    "light": ClockTenThirtyIconLightDuotone,
    "regular": ClockTenThirtyIconRegularDuotone,
    "thin": ClockTenThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockTenThirtyIconLightSharp,
    "regular": ClockTenThirtyIconRegularSharp,
    "solid": ClockTenThirtyIconSolidSharp,
    "thin": ClockTenThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockTenThirtyIconLightSharpDuotone,
    "regular": ClockTenThirtyIconRegularSharpDuotone,
    "solid": ClockTenThirtyIconSolidSharpDuotone,
    "thin": ClockTenThirtyIconThinSharpDuotone,
  },
};

export const ClockTenThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
