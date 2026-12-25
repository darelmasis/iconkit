import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HourglassClockIconLight as HourglassClockIconLightClassic, HourglassClockIconRegular as HourglassClockIconRegularClassic, HourglassClockIconSolid as HourglassClockIconSolidClassic, HourglassClockIconThin as HourglassClockIconThinClassic } from "../static/classic/h.js";
import { HourglassClockIconDefault as HourglassClockIconDefaultDuotone, HourglassClockIconLight as HourglassClockIconLightDuotone, HourglassClockIconRegular as HourglassClockIconRegularDuotone, HourglassClockIconThin as HourglassClockIconThinDuotone } from "../static/duotone/h.js";
import { HourglassClockIconLight as HourglassClockIconLightSharp, HourglassClockIconRegular as HourglassClockIconRegularSharp, HourglassClockIconSolid as HourglassClockIconSolidSharp, HourglassClockIconThin as HourglassClockIconThinSharp } from "../static/sharp/h.js";
import { HourglassClockIconLight as HourglassClockIconLightSharpDuotone, HourglassClockIconRegular as HourglassClockIconRegularSharpDuotone, HourglassClockIconSolid as HourglassClockIconSolidSharpDuotone, HourglassClockIconThin as HourglassClockIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HourglassClockIconLightClassic,
    "regular": HourglassClockIconRegularClassic,
    "solid": HourglassClockIconSolidClassic,
    "thin": HourglassClockIconThinClassic,
  },
  "duotone": {
    "default": HourglassClockIconDefaultDuotone,
    "light": HourglassClockIconLightDuotone,
    "regular": HourglassClockIconRegularDuotone,
    "thin": HourglassClockIconThinDuotone,
  },
  "sharp": {
    "light": HourglassClockIconLightSharp,
    "regular": HourglassClockIconRegularSharp,
    "solid": HourglassClockIconSolidSharp,
    "thin": HourglassClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": HourglassClockIconLightSharpDuotone,
    "regular": HourglassClockIconRegularSharpDuotone,
    "solid": HourglassClockIconSolidSharpDuotone,
    "thin": HourglassClockIconThinSharpDuotone,
  },
};

export const HourglassClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
