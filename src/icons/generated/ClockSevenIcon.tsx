import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockSevenIconLight as ClockSevenIconLightClassic, ClockSevenIconRegular as ClockSevenIconRegularClassic, ClockSevenIconSolid as ClockSevenIconSolidClassic, ClockSevenIconThin as ClockSevenIconThinClassic } from "../static/classic/c.js";
import { ClockSevenIconDefault as ClockSevenIconDefaultDuotone, ClockSevenIconLight as ClockSevenIconLightDuotone, ClockSevenIconRegular as ClockSevenIconRegularDuotone, ClockSevenIconThin as ClockSevenIconThinDuotone } from "../static/duotone/c.js";
import { ClockSevenIconLight as ClockSevenIconLightSharp, ClockSevenIconRegular as ClockSevenIconRegularSharp, ClockSevenIconSolid as ClockSevenIconSolidSharp, ClockSevenIconThin as ClockSevenIconThinSharp } from "../static/sharp/c.js";
import { ClockSevenIconLight as ClockSevenIconLightSharpDuotone, ClockSevenIconRegular as ClockSevenIconRegularSharpDuotone, ClockSevenIconSolid as ClockSevenIconSolidSharpDuotone, ClockSevenIconThin as ClockSevenIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockSevenIconLightClassic,
    "regular": ClockSevenIconRegularClassic,
    "solid": ClockSevenIconSolidClassic,
    "thin": ClockSevenIconThinClassic,
  },
  "duotone": {
    "default": ClockSevenIconDefaultDuotone,
    "light": ClockSevenIconLightDuotone,
    "regular": ClockSevenIconRegularDuotone,
    "thin": ClockSevenIconThinDuotone,
  },
  "sharp": {
    "light": ClockSevenIconLightSharp,
    "regular": ClockSevenIconRegularSharp,
    "solid": ClockSevenIconSolidSharp,
    "thin": ClockSevenIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockSevenIconLightSharpDuotone,
    "regular": ClockSevenIconRegularSharpDuotone,
    "solid": ClockSevenIconSolidSharpDuotone,
    "thin": ClockSevenIconThinSharpDuotone,
  },
};

export const ClockSevenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
