import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarArrowDownIconLight as CalendarArrowDownIconLightClassic, CalendarArrowDownIconRegular as CalendarArrowDownIconRegularClassic, CalendarArrowDownIconSolid as CalendarArrowDownIconSolidClassic, CalendarArrowDownIconThin as CalendarArrowDownIconThinClassic } from "../static/classic/c.js";
import { CalendarArrowDownIconDefault as CalendarArrowDownIconDefaultDuotone, CalendarArrowDownIconLight as CalendarArrowDownIconLightDuotone, CalendarArrowDownIconRegular as CalendarArrowDownIconRegularDuotone, CalendarArrowDownIconThin as CalendarArrowDownIconThinDuotone } from "../static/duotone/c.js";
import { CalendarArrowDownIconLight as CalendarArrowDownIconLightSharp, CalendarArrowDownIconRegular as CalendarArrowDownIconRegularSharp, CalendarArrowDownIconSolid as CalendarArrowDownIconSolidSharp, CalendarArrowDownIconThin as CalendarArrowDownIconThinSharp } from "../static/sharp/c.js";
import { CalendarArrowDownIconLight as CalendarArrowDownIconLightSharpDuotone, CalendarArrowDownIconRegular as CalendarArrowDownIconRegularSharpDuotone, CalendarArrowDownIconSolid as CalendarArrowDownIconSolidSharpDuotone, CalendarArrowDownIconThin as CalendarArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarArrowDownIconLightClassic,
    "regular": CalendarArrowDownIconRegularClassic,
    "solid": CalendarArrowDownIconSolidClassic,
    "thin": CalendarArrowDownIconThinClassic,
  },
  "duotone": {
    "default": CalendarArrowDownIconDefaultDuotone,
    "light": CalendarArrowDownIconLightDuotone,
    "regular": CalendarArrowDownIconRegularDuotone,
    "thin": CalendarArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": CalendarArrowDownIconLightSharp,
    "regular": CalendarArrowDownIconRegularSharp,
    "solid": CalendarArrowDownIconSolidSharp,
    "thin": CalendarArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarArrowDownIconLightSharpDuotone,
    "regular": CalendarArrowDownIconRegularSharpDuotone,
    "solid": CalendarArrowDownIconSolidSharpDuotone,
    "thin": CalendarArrowDownIconThinSharpDuotone,
  },
};

export const CalendarArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
