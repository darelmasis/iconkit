import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockElevenThirtyIconLight as ClockElevenThirtyIconLightClassic, ClockElevenThirtyIconRegular as ClockElevenThirtyIconRegularClassic, ClockElevenThirtyIconSolid as ClockElevenThirtyIconSolidClassic, ClockElevenThirtyIconThin as ClockElevenThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockElevenThirtyIconDefault as ClockElevenThirtyIconDefaultDuotone, ClockElevenThirtyIconLight as ClockElevenThirtyIconLightDuotone, ClockElevenThirtyIconRegular as ClockElevenThirtyIconRegularDuotone, ClockElevenThirtyIconThin as ClockElevenThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockElevenThirtyIconLight as ClockElevenThirtyIconLightSharp, ClockElevenThirtyIconRegular as ClockElevenThirtyIconRegularSharp, ClockElevenThirtyIconSolid as ClockElevenThirtyIconSolidSharp, ClockElevenThirtyIconThin as ClockElevenThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockElevenThirtyIconLight as ClockElevenThirtyIconLightSharpDuotone, ClockElevenThirtyIconRegular as ClockElevenThirtyIconRegularSharpDuotone, ClockElevenThirtyIconSolid as ClockElevenThirtyIconSolidSharpDuotone, ClockElevenThirtyIconThin as ClockElevenThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockElevenThirtyIconLightClassic,
    "regular": ClockElevenThirtyIconRegularClassic,
    "solid": ClockElevenThirtyIconSolidClassic,
    "thin": ClockElevenThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockElevenThirtyIconDefaultDuotone,
    "light": ClockElevenThirtyIconLightDuotone,
    "regular": ClockElevenThirtyIconRegularDuotone,
    "thin": ClockElevenThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockElevenThirtyIconLightSharp,
    "regular": ClockElevenThirtyIconRegularSharp,
    "solid": ClockElevenThirtyIconSolidSharp,
    "thin": ClockElevenThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockElevenThirtyIconLightSharpDuotone,
    "regular": ClockElevenThirtyIconRegularSharpDuotone,
    "solid": ClockElevenThirtyIconSolidSharpDuotone,
    "thin": ClockElevenThirtyIconThinSharpDuotone,
  },
};

export const ClockElevenThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
