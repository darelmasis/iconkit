import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarEditIconLight as CalendarEditIconLightClassic, CalendarEditIconRegular as CalendarEditIconRegularClassic, CalendarEditIconSolid as CalendarEditIconSolidClassic, CalendarEditIconThin as CalendarEditIconThinClassic } from "../static/classic/c.js";
import { CalendarEditIconDefault as CalendarEditIconDefaultDuotone, CalendarEditIconLight as CalendarEditIconLightDuotone, CalendarEditIconRegular as CalendarEditIconRegularDuotone, CalendarEditIconThin as CalendarEditIconThinDuotone } from "../static/duotone/c.js";
import { CalendarEditIconLight as CalendarEditIconLightSharp, CalendarEditIconRegular as CalendarEditIconRegularSharp, CalendarEditIconSolid as CalendarEditIconSolidSharp, CalendarEditIconThin as CalendarEditIconThinSharp } from "../static/sharp/c.js";
import { CalendarEditIconLight as CalendarEditIconLightSharpDuotone, CalendarEditIconRegular as CalendarEditIconRegularSharpDuotone, CalendarEditIconSolid as CalendarEditIconSolidSharpDuotone, CalendarEditIconThin as CalendarEditIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarEditIconLightClassic,
    "regular": CalendarEditIconRegularClassic,
    "solid": CalendarEditIconSolidClassic,
    "thin": CalendarEditIconThinClassic,
  },
  "duotone": {
    "default": CalendarEditIconDefaultDuotone,
    "light": CalendarEditIconLightDuotone,
    "regular": CalendarEditIconRegularDuotone,
    "thin": CalendarEditIconThinDuotone,
  },
  "sharp": {
    "light": CalendarEditIconLightSharp,
    "regular": CalendarEditIconRegularSharp,
    "solid": CalendarEditIconSolidSharp,
    "thin": CalendarEditIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarEditIconLightSharpDuotone,
    "regular": CalendarEditIconRegularSharpDuotone,
    "solid": CalendarEditIconSolidSharpDuotone,
    "thin": CalendarEditIconThinSharpDuotone,
  },
};

export const CalendarEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
