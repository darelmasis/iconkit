import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarWeekIconLight as CalendarWeekIconLightClassic, CalendarWeekIconRegular as CalendarWeekIconRegularClassic, CalendarWeekIconSolid as CalendarWeekIconSolidClassic, CalendarWeekIconThin as CalendarWeekIconThinClassic } from "../static/classic/c.js";
import { CalendarWeekIconDefault as CalendarWeekIconDefaultDuotone, CalendarWeekIconLight as CalendarWeekIconLightDuotone, CalendarWeekIconRegular as CalendarWeekIconRegularDuotone, CalendarWeekIconThin as CalendarWeekIconThinDuotone } from "../static/duotone/c.js";
import { CalendarWeekIconLight as CalendarWeekIconLightSharp, CalendarWeekIconRegular as CalendarWeekIconRegularSharp, CalendarWeekIconSolid as CalendarWeekIconSolidSharp, CalendarWeekIconThin as CalendarWeekIconThinSharp } from "../static/sharp/c.js";
import { CalendarWeekIconLight as CalendarWeekIconLightSharpDuotone, CalendarWeekIconRegular as CalendarWeekIconRegularSharpDuotone, CalendarWeekIconSolid as CalendarWeekIconSolidSharpDuotone, CalendarWeekIconThin as CalendarWeekIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarWeekIconLightClassic,
    "regular": CalendarWeekIconRegularClassic,
    "solid": CalendarWeekIconSolidClassic,
    "thin": CalendarWeekIconThinClassic,
  },
  "duotone": {
    "default": CalendarWeekIconDefaultDuotone,
    "light": CalendarWeekIconLightDuotone,
    "regular": CalendarWeekIconRegularDuotone,
    "thin": CalendarWeekIconThinDuotone,
  },
  "sharp": {
    "light": CalendarWeekIconLightSharp,
    "regular": CalendarWeekIconRegularSharp,
    "solid": CalendarWeekIconSolidSharp,
    "thin": CalendarWeekIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarWeekIconLightSharpDuotone,
    "regular": CalendarWeekIconRegularSharpDuotone,
    "solid": CalendarWeekIconSolidSharpDuotone,
    "thin": CalendarWeekIconThinSharpDuotone,
  },
};

export const CalendarWeekIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
