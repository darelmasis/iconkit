import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockSevenThirtyIconLight as ClockSevenThirtyIconLightClassic, ClockSevenThirtyIconRegular as ClockSevenThirtyIconRegularClassic, ClockSevenThirtyIconSolid as ClockSevenThirtyIconSolidClassic, ClockSevenThirtyIconThin as ClockSevenThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockSevenThirtyIconDefault as ClockSevenThirtyIconDefaultDuotone, ClockSevenThirtyIconLight as ClockSevenThirtyIconLightDuotone, ClockSevenThirtyIconRegular as ClockSevenThirtyIconRegularDuotone, ClockSevenThirtyIconThin as ClockSevenThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockSevenThirtyIconLight as ClockSevenThirtyIconLightSharp, ClockSevenThirtyIconRegular as ClockSevenThirtyIconRegularSharp, ClockSevenThirtyIconSolid as ClockSevenThirtyIconSolidSharp, ClockSevenThirtyIconThin as ClockSevenThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockSevenThirtyIconLight as ClockSevenThirtyIconLightSharpDuotone, ClockSevenThirtyIconRegular as ClockSevenThirtyIconRegularSharpDuotone, ClockSevenThirtyIconSolid as ClockSevenThirtyIconSolidSharpDuotone, ClockSevenThirtyIconThin as ClockSevenThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockSevenThirtyIconLightClassic,
    "regular": ClockSevenThirtyIconRegularClassic,
    "solid": ClockSevenThirtyIconSolidClassic,
    "thin": ClockSevenThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockSevenThirtyIconDefaultDuotone,
    "light": ClockSevenThirtyIconLightDuotone,
    "regular": ClockSevenThirtyIconRegularDuotone,
    "thin": ClockSevenThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockSevenThirtyIconLightSharp,
    "regular": ClockSevenThirtyIconRegularSharp,
    "solid": ClockSevenThirtyIconSolidSharp,
    "thin": ClockSevenThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockSevenThirtyIconLightSharpDuotone,
    "regular": ClockSevenThirtyIconRegularSharpDuotone,
    "solid": ClockSevenThirtyIconSolidSharpDuotone,
    "thin": ClockSevenThirtyIconThinSharpDuotone,
  },
};

export const ClockSevenThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
