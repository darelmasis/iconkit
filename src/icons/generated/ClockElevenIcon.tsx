import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockElevenIconLight as ClockElevenIconLightClassic, ClockElevenIconRegular as ClockElevenIconRegularClassic, ClockElevenIconSolid as ClockElevenIconSolidClassic, ClockElevenIconThin as ClockElevenIconThinClassic } from "../static/classic/c.js";
import { ClockElevenIconDefault as ClockElevenIconDefaultDuotone, ClockElevenIconLight as ClockElevenIconLightDuotone, ClockElevenIconRegular as ClockElevenIconRegularDuotone, ClockElevenIconThin as ClockElevenIconThinDuotone } from "../static/duotone/c.js";
import { ClockElevenIconLight as ClockElevenIconLightSharp, ClockElevenIconRegular as ClockElevenIconRegularSharp, ClockElevenIconSolid as ClockElevenIconSolidSharp, ClockElevenIconThin as ClockElevenIconThinSharp } from "../static/sharp/c.js";
import { ClockElevenIconLight as ClockElevenIconLightSharpDuotone, ClockElevenIconRegular as ClockElevenIconRegularSharpDuotone, ClockElevenIconSolid as ClockElevenIconSolidSharpDuotone, ClockElevenIconThin as ClockElevenIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockElevenIconLightClassic,
    "regular": ClockElevenIconRegularClassic,
    "solid": ClockElevenIconSolidClassic,
    "thin": ClockElevenIconThinClassic,
  },
  "duotone": {
    "default": ClockElevenIconDefaultDuotone,
    "light": ClockElevenIconLightDuotone,
    "regular": ClockElevenIconRegularDuotone,
    "thin": ClockElevenIconThinDuotone,
  },
  "sharp": {
    "light": ClockElevenIconLightSharp,
    "regular": ClockElevenIconRegularSharp,
    "solid": ClockElevenIconSolidSharp,
    "thin": ClockElevenIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockElevenIconLightSharpDuotone,
    "regular": ClockElevenIconRegularSharpDuotone,
    "solid": ClockElevenIconSolidSharpDuotone,
    "thin": ClockElevenIconThinSharpDuotone,
  },
};

export const ClockElevenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
