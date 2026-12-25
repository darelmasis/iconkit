import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockOneIconLight as ClockOneIconLightClassic, ClockOneIconRegular as ClockOneIconRegularClassic, ClockOneIconSolid as ClockOneIconSolidClassic, ClockOneIconThin as ClockOneIconThinClassic } from "../static/classic/c.js";
import { ClockOneIconDefault as ClockOneIconDefaultDuotone, ClockOneIconLight as ClockOneIconLightDuotone, ClockOneIconRegular as ClockOneIconRegularDuotone, ClockOneIconThin as ClockOneIconThinDuotone } from "../static/duotone/c.js";
import { ClockOneIconLight as ClockOneIconLightSharp, ClockOneIconRegular as ClockOneIconRegularSharp, ClockOneIconSolid as ClockOneIconSolidSharp, ClockOneIconThin as ClockOneIconThinSharp } from "../static/sharp/c.js";
import { ClockOneIconLight as ClockOneIconLightSharpDuotone, ClockOneIconRegular as ClockOneIconRegularSharpDuotone, ClockOneIconSolid as ClockOneIconSolidSharpDuotone, ClockOneIconThin as ClockOneIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockOneIconLightClassic,
    "regular": ClockOneIconRegularClassic,
    "solid": ClockOneIconSolidClassic,
    "thin": ClockOneIconThinClassic,
  },
  "duotone": {
    "default": ClockOneIconDefaultDuotone,
    "light": ClockOneIconLightDuotone,
    "regular": ClockOneIconRegularDuotone,
    "thin": ClockOneIconThinDuotone,
  },
  "sharp": {
    "light": ClockOneIconLightSharp,
    "regular": ClockOneIconRegularSharp,
    "solid": ClockOneIconSolidSharp,
    "thin": ClockOneIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockOneIconLightSharpDuotone,
    "regular": ClockOneIconRegularSharpDuotone,
    "solid": ClockOneIconSolidSharpDuotone,
    "thin": ClockOneIconThinSharpDuotone,
  },
};

export const ClockOneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
