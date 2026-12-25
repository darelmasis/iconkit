import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockNineThirtyIconLight as ClockNineThirtyIconLightClassic, ClockNineThirtyIconRegular as ClockNineThirtyIconRegularClassic, ClockNineThirtyIconSolid as ClockNineThirtyIconSolidClassic, ClockNineThirtyIconThin as ClockNineThirtyIconThinClassic } from "../static/classic/c.js";
import { ClockNineThirtyIconDefault as ClockNineThirtyIconDefaultDuotone, ClockNineThirtyIconLight as ClockNineThirtyIconLightDuotone, ClockNineThirtyIconRegular as ClockNineThirtyIconRegularDuotone, ClockNineThirtyIconThin as ClockNineThirtyIconThinDuotone } from "../static/duotone/c.js";
import { ClockNineThirtyIconLight as ClockNineThirtyIconLightSharp, ClockNineThirtyIconRegular as ClockNineThirtyIconRegularSharp, ClockNineThirtyIconSolid as ClockNineThirtyIconSolidSharp, ClockNineThirtyIconThin as ClockNineThirtyIconThinSharp } from "../static/sharp/c.js";
import { ClockNineThirtyIconLight as ClockNineThirtyIconLightSharpDuotone, ClockNineThirtyIconRegular as ClockNineThirtyIconRegularSharpDuotone, ClockNineThirtyIconSolid as ClockNineThirtyIconSolidSharpDuotone, ClockNineThirtyIconThin as ClockNineThirtyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockNineThirtyIconLightClassic,
    "regular": ClockNineThirtyIconRegularClassic,
    "solid": ClockNineThirtyIconSolidClassic,
    "thin": ClockNineThirtyIconThinClassic,
  },
  "duotone": {
    "default": ClockNineThirtyIconDefaultDuotone,
    "light": ClockNineThirtyIconLightDuotone,
    "regular": ClockNineThirtyIconRegularDuotone,
    "thin": ClockNineThirtyIconThinDuotone,
  },
  "sharp": {
    "light": ClockNineThirtyIconLightSharp,
    "regular": ClockNineThirtyIconRegularSharp,
    "solid": ClockNineThirtyIconSolidSharp,
    "thin": ClockNineThirtyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockNineThirtyIconLightSharpDuotone,
    "regular": ClockNineThirtyIconRegularSharpDuotone,
    "solid": ClockNineThirtyIconSolidSharpDuotone,
    "thin": ClockNineThirtyIconThinSharpDuotone,
  },
};

export const ClockNineThirtyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
