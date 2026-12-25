import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarCircleMinusIconLight as CalendarCircleMinusIconLightClassic, CalendarCircleMinusIconRegular as CalendarCircleMinusIconRegularClassic, CalendarCircleMinusIconSolid as CalendarCircleMinusIconSolidClassic, CalendarCircleMinusIconThin as CalendarCircleMinusIconThinClassic } from "../static/classic/c.js";
import { CalendarCircleMinusIconDefault as CalendarCircleMinusIconDefaultDuotone, CalendarCircleMinusIconLight as CalendarCircleMinusIconLightDuotone, CalendarCircleMinusIconRegular as CalendarCircleMinusIconRegularDuotone, CalendarCircleMinusIconThin as CalendarCircleMinusIconThinDuotone } from "../static/duotone/c.js";
import { CalendarCircleMinusIconLight as CalendarCircleMinusIconLightSharp, CalendarCircleMinusIconRegular as CalendarCircleMinusIconRegularSharp, CalendarCircleMinusIconSolid as CalendarCircleMinusIconSolidSharp, CalendarCircleMinusIconThin as CalendarCircleMinusIconThinSharp } from "../static/sharp/c.js";
import { CalendarCircleMinusIconLight as CalendarCircleMinusIconLightSharpDuotone, CalendarCircleMinusIconRegular as CalendarCircleMinusIconRegularSharpDuotone, CalendarCircleMinusIconSolid as CalendarCircleMinusIconSolidSharpDuotone, CalendarCircleMinusIconThin as CalendarCircleMinusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarCircleMinusIconLightClassic,
    "regular": CalendarCircleMinusIconRegularClassic,
    "solid": CalendarCircleMinusIconSolidClassic,
    "thin": CalendarCircleMinusIconThinClassic,
  },
  "duotone": {
    "default": CalendarCircleMinusIconDefaultDuotone,
    "light": CalendarCircleMinusIconLightDuotone,
    "regular": CalendarCircleMinusIconRegularDuotone,
    "thin": CalendarCircleMinusIconThinDuotone,
  },
  "sharp": {
    "light": CalendarCircleMinusIconLightSharp,
    "regular": CalendarCircleMinusIconRegularSharp,
    "solid": CalendarCircleMinusIconSolidSharp,
    "thin": CalendarCircleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarCircleMinusIconLightSharpDuotone,
    "regular": CalendarCircleMinusIconRegularSharpDuotone,
    "solid": CalendarCircleMinusIconSolidSharpDuotone,
    "thin": CalendarCircleMinusIconThinSharpDuotone,
  },
};

export const CalendarCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
