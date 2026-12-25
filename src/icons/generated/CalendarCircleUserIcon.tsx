import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarCircleUserIconLight as CalendarCircleUserIconLightClassic, CalendarCircleUserIconRegular as CalendarCircleUserIconRegularClassic, CalendarCircleUserIconSolid as CalendarCircleUserIconSolidClassic, CalendarCircleUserIconThin as CalendarCircleUserIconThinClassic } from "../static/classic/c.js";
import { CalendarCircleUserIconDefault as CalendarCircleUserIconDefaultDuotone, CalendarCircleUserIconLight as CalendarCircleUserIconLightDuotone, CalendarCircleUserIconRegular as CalendarCircleUserIconRegularDuotone, CalendarCircleUserIconThin as CalendarCircleUserIconThinDuotone } from "../static/duotone/c.js";
import { CalendarCircleUserIconLight as CalendarCircleUserIconLightSharp, CalendarCircleUserIconRegular as CalendarCircleUserIconRegularSharp, CalendarCircleUserIconSolid as CalendarCircleUserIconSolidSharp, CalendarCircleUserIconThin as CalendarCircleUserIconThinSharp } from "../static/sharp/c.js";
import { CalendarCircleUserIconLight as CalendarCircleUserIconLightSharpDuotone, CalendarCircleUserIconRegular as CalendarCircleUserIconRegularSharpDuotone, CalendarCircleUserIconSolid as CalendarCircleUserIconSolidSharpDuotone, CalendarCircleUserIconThin as CalendarCircleUserIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarCircleUserIconLightClassic,
    "regular": CalendarCircleUserIconRegularClassic,
    "solid": CalendarCircleUserIconSolidClassic,
    "thin": CalendarCircleUserIconThinClassic,
  },
  "duotone": {
    "default": CalendarCircleUserIconDefaultDuotone,
    "light": CalendarCircleUserIconLightDuotone,
    "regular": CalendarCircleUserIconRegularDuotone,
    "thin": CalendarCircleUserIconThinDuotone,
  },
  "sharp": {
    "light": CalendarCircleUserIconLightSharp,
    "regular": CalendarCircleUserIconRegularSharp,
    "solid": CalendarCircleUserIconSolidSharp,
    "thin": CalendarCircleUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarCircleUserIconLightSharpDuotone,
    "regular": CalendarCircleUserIconRegularSharpDuotone,
    "solid": CalendarCircleUserIconSolidSharpDuotone,
    "thin": CalendarCircleUserIconThinSharpDuotone,
  },
};

export const CalendarCircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
