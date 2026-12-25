import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LightsHolidayIconLight as LightsHolidayIconLightClassic, LightsHolidayIconRegular as LightsHolidayIconRegularClassic, LightsHolidayIconSolid as LightsHolidayIconSolidClassic, LightsHolidayIconThin as LightsHolidayIconThinClassic } from "../static/classic/l.js";
import { LightsHolidayIconDefault as LightsHolidayIconDefaultDuotone, LightsHolidayIconLight as LightsHolidayIconLightDuotone, LightsHolidayIconRegular as LightsHolidayIconRegularDuotone, LightsHolidayIconThin as LightsHolidayIconThinDuotone } from "../static/duotone/l.js";
import { LightsHolidayIconLight as LightsHolidayIconLightSharp, LightsHolidayIconRegular as LightsHolidayIconRegularSharp, LightsHolidayIconSolid as LightsHolidayIconSolidSharp, LightsHolidayIconThin as LightsHolidayIconThinSharp } from "../static/sharp/l.js";
import { LightsHolidayIconLight as LightsHolidayIconLightSharpDuotone, LightsHolidayIconRegular as LightsHolidayIconRegularSharpDuotone, LightsHolidayIconSolid as LightsHolidayIconSolidSharpDuotone, LightsHolidayIconThin as LightsHolidayIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LightsHolidayIconLightClassic,
    "regular": LightsHolidayIconRegularClassic,
    "solid": LightsHolidayIconSolidClassic,
    "thin": LightsHolidayIconThinClassic,
  },
  "duotone": {
    "default": LightsHolidayIconDefaultDuotone,
    "light": LightsHolidayIconLightDuotone,
    "regular": LightsHolidayIconRegularDuotone,
    "thin": LightsHolidayIconThinDuotone,
  },
  "sharp": {
    "light": LightsHolidayIconLightSharp,
    "regular": LightsHolidayIconRegularSharp,
    "solid": LightsHolidayIconSolidSharp,
    "thin": LightsHolidayIconThinSharp,
  },
  "sharp-duotone": {
    "light": LightsHolidayIconLightSharpDuotone,
    "regular": LightsHolidayIconRegularSharpDuotone,
    "solid": LightsHolidayIconSolidSharpDuotone,
    "thin": LightsHolidayIconThinSharpDuotone,
  },
};

export const LightsHolidayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
