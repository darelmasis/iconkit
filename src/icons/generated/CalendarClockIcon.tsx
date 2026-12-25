import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarClockIconLight as CalendarClockIconLightClassic, CalendarClockIconRegular as CalendarClockIconRegularClassic, CalendarClockIconSolid as CalendarClockIconSolidClassic, CalendarClockIconThin as CalendarClockIconThinClassic } from "../static/classic/c.js";
import { CalendarClockIconDefault as CalendarClockIconDefaultDuotone, CalendarClockIconLight as CalendarClockIconLightDuotone, CalendarClockIconRegular as CalendarClockIconRegularDuotone, CalendarClockIconThin as CalendarClockIconThinDuotone } from "../static/duotone/c.js";
import { CalendarClockIconLight as CalendarClockIconLightSharp, CalendarClockIconRegular as CalendarClockIconRegularSharp, CalendarClockIconSolid as CalendarClockIconSolidSharp, CalendarClockIconThin as CalendarClockIconThinSharp } from "../static/sharp/c.js";
import { CalendarClockIconLight as CalendarClockIconLightSharpDuotone, CalendarClockIconRegular as CalendarClockIconRegularSharpDuotone, CalendarClockIconSolid as CalendarClockIconSolidSharpDuotone, CalendarClockIconThin as CalendarClockIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarClockIconLightClassic,
    "regular": CalendarClockIconRegularClassic,
    "solid": CalendarClockIconSolidClassic,
    "thin": CalendarClockIconThinClassic,
  },
  "duotone": {
    "default": CalendarClockIconDefaultDuotone,
    "light": CalendarClockIconLightDuotone,
    "regular": CalendarClockIconRegularDuotone,
    "thin": CalendarClockIconThinDuotone,
  },
  "sharp": {
    "light": CalendarClockIconLightSharp,
    "regular": CalendarClockIconRegularSharp,
    "solid": CalendarClockIconSolidSharp,
    "thin": CalendarClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarClockIconLightSharpDuotone,
    "regular": CalendarClockIconRegularSharpDuotone,
    "solid": CalendarClockIconSolidSharpDuotone,
    "thin": CalendarClockIconThinSharpDuotone,
  },
};

export const CalendarClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
