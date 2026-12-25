import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarTimesIconLight as CalendarTimesIconLightClassic, CalendarTimesIconRegular as CalendarTimesIconRegularClassic, CalendarTimesIconSolid as CalendarTimesIconSolidClassic, CalendarTimesIconThin as CalendarTimesIconThinClassic } from "../static/classic/c.js";
import { CalendarTimesIconDefault as CalendarTimesIconDefaultDuotone, CalendarTimesIconLight as CalendarTimesIconLightDuotone, CalendarTimesIconRegular as CalendarTimesIconRegularDuotone, CalendarTimesIconThin as CalendarTimesIconThinDuotone } from "../static/duotone/c.js";
import { CalendarTimesIconLight as CalendarTimesIconLightSharp, CalendarTimesIconRegular as CalendarTimesIconRegularSharp, CalendarTimesIconSolid as CalendarTimesIconSolidSharp, CalendarTimesIconThin as CalendarTimesIconThinSharp } from "../static/sharp/c.js";
import { CalendarTimesIconLight as CalendarTimesIconLightSharpDuotone, CalendarTimesIconRegular as CalendarTimesIconRegularSharpDuotone, CalendarTimesIconSolid as CalendarTimesIconSolidSharpDuotone, CalendarTimesIconThin as CalendarTimesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarTimesIconLightClassic,
    "regular": CalendarTimesIconRegularClassic,
    "solid": CalendarTimesIconSolidClassic,
    "thin": CalendarTimesIconThinClassic,
  },
  "duotone": {
    "default": CalendarTimesIconDefaultDuotone,
    "light": CalendarTimesIconLightDuotone,
    "regular": CalendarTimesIconRegularDuotone,
    "thin": CalendarTimesIconThinDuotone,
  },
  "sharp": {
    "light": CalendarTimesIconLightSharp,
    "regular": CalendarTimesIconRegularSharp,
    "solid": CalendarTimesIconSolidSharp,
    "thin": CalendarTimesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarTimesIconLightSharpDuotone,
    "regular": CalendarTimesIconRegularSharpDuotone,
    "solid": CalendarTimesIconSolidSharpDuotone,
    "thin": CalendarTimesIconThinSharpDuotone,
  },
};

export const CalendarTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
