import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarArrowUpIconLight as CalendarArrowUpIconLightClassic, CalendarArrowUpIconRegular as CalendarArrowUpIconRegularClassic, CalendarArrowUpIconSolid as CalendarArrowUpIconSolidClassic, CalendarArrowUpIconThin as CalendarArrowUpIconThinClassic } from "../static/classic/c.js";
import { CalendarArrowUpIconDefault as CalendarArrowUpIconDefaultDuotone, CalendarArrowUpIconLight as CalendarArrowUpIconLightDuotone, CalendarArrowUpIconRegular as CalendarArrowUpIconRegularDuotone, CalendarArrowUpIconThin as CalendarArrowUpIconThinDuotone } from "../static/duotone/c.js";
import { CalendarArrowUpIconLight as CalendarArrowUpIconLightSharp, CalendarArrowUpIconRegular as CalendarArrowUpIconRegularSharp, CalendarArrowUpIconSolid as CalendarArrowUpIconSolidSharp, CalendarArrowUpIconThin as CalendarArrowUpIconThinSharp } from "../static/sharp/c.js";
import { CalendarArrowUpIconLight as CalendarArrowUpIconLightSharpDuotone, CalendarArrowUpIconRegular as CalendarArrowUpIconRegularSharpDuotone, CalendarArrowUpIconSolid as CalendarArrowUpIconSolidSharpDuotone, CalendarArrowUpIconThin as CalendarArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarArrowUpIconLightClassic,
    "regular": CalendarArrowUpIconRegularClassic,
    "solid": CalendarArrowUpIconSolidClassic,
    "thin": CalendarArrowUpIconThinClassic,
  },
  "duotone": {
    "default": CalendarArrowUpIconDefaultDuotone,
    "light": CalendarArrowUpIconLightDuotone,
    "regular": CalendarArrowUpIconRegularDuotone,
    "thin": CalendarArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": CalendarArrowUpIconLightSharp,
    "regular": CalendarArrowUpIconRegularSharp,
    "solid": CalendarArrowUpIconSolidSharp,
    "thin": CalendarArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarArrowUpIconLightSharpDuotone,
    "regular": CalendarArrowUpIconRegularSharpDuotone,
    "solid": CalendarArrowUpIconSolidSharpDuotone,
    "thin": CalendarArrowUpIconThinSharpDuotone,
  },
};

export const CalendarArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
