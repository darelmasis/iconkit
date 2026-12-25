import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockEightIconLight as ClockEightIconLightClassic, ClockEightIconRegular as ClockEightIconRegularClassic, ClockEightIconSolid as ClockEightIconSolidClassic, ClockEightIconThin as ClockEightIconThinClassic } from "../static/classic/c.js";
import { ClockEightIconDefault as ClockEightIconDefaultDuotone, ClockEightIconLight as ClockEightIconLightDuotone, ClockEightIconRegular as ClockEightIconRegularDuotone, ClockEightIconThin as ClockEightIconThinDuotone } from "../static/duotone/c.js";
import { ClockEightIconLight as ClockEightIconLightSharp, ClockEightIconRegular as ClockEightIconRegularSharp, ClockEightIconSolid as ClockEightIconSolidSharp, ClockEightIconThin as ClockEightIconThinSharp } from "../static/sharp/c.js";
import { ClockEightIconLight as ClockEightIconLightSharpDuotone, ClockEightIconRegular as ClockEightIconRegularSharpDuotone, ClockEightIconSolid as ClockEightIconSolidSharpDuotone, ClockEightIconThin as ClockEightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockEightIconLightClassic,
    "regular": ClockEightIconRegularClassic,
    "solid": ClockEightIconSolidClassic,
    "thin": ClockEightIconThinClassic,
  },
  "duotone": {
    "default": ClockEightIconDefaultDuotone,
    "light": ClockEightIconLightDuotone,
    "regular": ClockEightIconRegularDuotone,
    "thin": ClockEightIconThinDuotone,
  },
  "sharp": {
    "light": ClockEightIconLightSharp,
    "regular": ClockEightIconRegularSharp,
    "solid": ClockEightIconSolidSharp,
    "thin": ClockEightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockEightIconLightSharpDuotone,
    "regular": ClockEightIconRegularSharpDuotone,
    "solid": ClockEightIconSolidSharpDuotone,
    "thin": ClockEightIconThinSharpDuotone,
  },
};

export const ClockEightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
