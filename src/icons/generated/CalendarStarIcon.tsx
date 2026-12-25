import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarStarIconLight as CalendarStarIconLightClassic, CalendarStarIconRegular as CalendarStarIconRegularClassic, CalendarStarIconSolid as CalendarStarIconSolidClassic, CalendarStarIconThin as CalendarStarIconThinClassic } from "../static/classic/c.js";
import { CalendarStarIconDefault as CalendarStarIconDefaultDuotone, CalendarStarIconLight as CalendarStarIconLightDuotone, CalendarStarIconRegular as CalendarStarIconRegularDuotone, CalendarStarIconThin as CalendarStarIconThinDuotone } from "../static/duotone/c.js";
import { CalendarStarIconLight as CalendarStarIconLightSharp, CalendarStarIconRegular as CalendarStarIconRegularSharp, CalendarStarIconSolid as CalendarStarIconSolidSharp, CalendarStarIconThin as CalendarStarIconThinSharp } from "../static/sharp/c.js";
import { CalendarStarIconLight as CalendarStarIconLightSharpDuotone, CalendarStarIconRegular as CalendarStarIconRegularSharpDuotone, CalendarStarIconSolid as CalendarStarIconSolidSharpDuotone, CalendarStarIconThin as CalendarStarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarStarIconLightClassic,
    "regular": CalendarStarIconRegularClassic,
    "solid": CalendarStarIconSolidClassic,
    "thin": CalendarStarIconThinClassic,
  },
  "duotone": {
    "default": CalendarStarIconDefaultDuotone,
    "light": CalendarStarIconLightDuotone,
    "regular": CalendarStarIconRegularDuotone,
    "thin": CalendarStarIconThinDuotone,
  },
  "sharp": {
    "light": CalendarStarIconLightSharp,
    "regular": CalendarStarIconRegularSharp,
    "solid": CalendarStarIconSolidSharp,
    "thin": CalendarStarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarStarIconLightSharpDuotone,
    "regular": CalendarStarIconRegularSharpDuotone,
    "solid": CalendarStarIconSolidSharpDuotone,
    "thin": CalendarStarIconThinSharpDuotone,
  },
};

export const CalendarStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
