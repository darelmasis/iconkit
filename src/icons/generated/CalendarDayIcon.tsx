import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarDayIconLight as CalendarDayIconLightClassic, CalendarDayIconRegular as CalendarDayIconRegularClassic, CalendarDayIconSolid as CalendarDayIconSolidClassic, CalendarDayIconThin as CalendarDayIconThinClassic } from "../static/classic/c.js";
import { CalendarDayIconDefault as CalendarDayIconDefaultDuotone, CalendarDayIconLight as CalendarDayIconLightDuotone, CalendarDayIconRegular as CalendarDayIconRegularDuotone, CalendarDayIconThin as CalendarDayIconThinDuotone } from "../static/duotone/c.js";
import { CalendarDayIconLight as CalendarDayIconLightSharp, CalendarDayIconRegular as CalendarDayIconRegularSharp, CalendarDayIconSolid as CalendarDayIconSolidSharp, CalendarDayIconThin as CalendarDayIconThinSharp } from "../static/sharp/c.js";
import { CalendarDayIconLight as CalendarDayIconLightSharpDuotone, CalendarDayIconRegular as CalendarDayIconRegularSharpDuotone, CalendarDayIconSolid as CalendarDayIconSolidSharpDuotone, CalendarDayIconThin as CalendarDayIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarDayIconLightClassic,
    "regular": CalendarDayIconRegularClassic,
    "solid": CalendarDayIconSolidClassic,
    "thin": CalendarDayIconThinClassic,
  },
  "duotone": {
    "default": CalendarDayIconDefaultDuotone,
    "light": CalendarDayIconLightDuotone,
    "regular": CalendarDayIconRegularDuotone,
    "thin": CalendarDayIconThinDuotone,
  },
  "sharp": {
    "light": CalendarDayIconLightSharp,
    "regular": CalendarDayIconRegularSharp,
    "solid": CalendarDayIconSolidSharp,
    "thin": CalendarDayIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarDayIconLightSharpDuotone,
    "regular": CalendarDayIconRegularSharpDuotone,
    "solid": CalendarDayIconSolidSharpDuotone,
    "thin": CalendarDayIconThinSharpDuotone,
  },
};

export const CalendarDayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
