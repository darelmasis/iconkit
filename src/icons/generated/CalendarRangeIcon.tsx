import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarRangeIconLight as CalendarRangeIconLightClassic, CalendarRangeIconRegular as CalendarRangeIconRegularClassic, CalendarRangeIconSolid as CalendarRangeIconSolidClassic, CalendarRangeIconThin as CalendarRangeIconThinClassic } from "../static/classic/c.js";
import { CalendarRangeIconDefault as CalendarRangeIconDefaultDuotone, CalendarRangeIconLight as CalendarRangeIconLightDuotone, CalendarRangeIconRegular as CalendarRangeIconRegularDuotone, CalendarRangeIconThin as CalendarRangeIconThinDuotone } from "../static/duotone/c.js";
import { CalendarRangeIconLight as CalendarRangeIconLightSharp, CalendarRangeIconRegular as CalendarRangeIconRegularSharp, CalendarRangeIconSolid as CalendarRangeIconSolidSharp, CalendarRangeIconThin as CalendarRangeIconThinSharp } from "../static/sharp/c.js";
import { CalendarRangeIconLight as CalendarRangeIconLightSharpDuotone, CalendarRangeIconRegular as CalendarRangeIconRegularSharpDuotone, CalendarRangeIconSolid as CalendarRangeIconSolidSharpDuotone, CalendarRangeIconThin as CalendarRangeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarRangeIconLightClassic,
    "regular": CalendarRangeIconRegularClassic,
    "solid": CalendarRangeIconSolidClassic,
    "thin": CalendarRangeIconThinClassic,
  },
  "duotone": {
    "default": CalendarRangeIconDefaultDuotone,
    "light": CalendarRangeIconLightDuotone,
    "regular": CalendarRangeIconRegularDuotone,
    "thin": CalendarRangeIconThinDuotone,
  },
  "sharp": {
    "light": CalendarRangeIconLightSharp,
    "regular": CalendarRangeIconRegularSharp,
    "solid": CalendarRangeIconSolidSharp,
    "thin": CalendarRangeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarRangeIconLightSharpDuotone,
    "regular": CalendarRangeIconRegularSharpDuotone,
    "solid": CalendarRangeIconSolidSharpDuotone,
    "thin": CalendarRangeIconThinSharpDuotone,
  },
};

export const CalendarRangeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
