import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockFourThirtyIconLight as ClockFourThirtyIconLightClassic, ClockFourThirtyIconRegular as ClockFourThirtyIconRegularClassic, ClockFourThirtyIconSolid as ClockFourThirtyIconSolidClassic, ClockFourThirtyIconThin as ClockFourThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockFourThirtyIconDefault as ClockFourThirtyIconDefaultDuotone, ClockFourThirtyIconLight as ClockFourThirtyIconLightDuotone, ClockFourThirtyIconRegular as ClockFourThirtyIconRegularDuotone, ClockFourThirtyIconThin as ClockFourThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockFourThirtyIconLight as ClockFourThirtyIconLightSharp, ClockFourThirtyIconRegular as ClockFourThirtyIconRegularSharp, ClockFourThirtyIconSolid as ClockFourThirtyIconSolidSharp, ClockFourThirtyIconThin as ClockFourThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockFourThirtyIconLight as ClockFourThirtyIconLightSharpDuotone, ClockFourThirtyIconRegular as ClockFourThirtyIconRegularSharpDuotone, ClockFourThirtyIconSolid as ClockFourThirtyIconSolidSharpDuotone, ClockFourThirtyIconThin as ClockFourThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockFourThirtyIconLightClassic,
    "regular": ClockFourThirtyIconRegularClassic,
    "solid": ClockFourThirtyIconSolidClassic,
    "thin": ClockFourThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockFourThirtyIconDefaultDuotone,
    "light": ClockFourThirtyIconLightDuotone,
    "regular": ClockFourThirtyIconRegularDuotone,
    "thin": ClockFourThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockFourThirtyIconLightSharp,
    "regular": ClockFourThirtyIconRegularSharp,
    "solid": ClockFourThirtyIconSolidSharp,
    "thin": ClockFourThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockFourThirtyIconLightSharpDuotone,
    "regular": ClockFourThirtyIconRegularSharpDuotone,
    "solid": ClockFourThirtyIconSolidSharpDuotone,
    "thin": ClockFourThirtyIconThinSharpDuotone,
  },
};

export const ClockFourThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
