import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarCircleIconLight as CalendarCircleIconLightClassic, CalendarCircleIconRegular as CalendarCircleIconRegularClassic, CalendarCircleIconSolid as CalendarCircleIconSolidClassic, CalendarCircleIconThin as CalendarCircleIconThinClassic } from "../static/classic/c.js";
import { CalendarCircleIconDefault as CalendarCircleIconDefaultDuotone, CalendarCircleIconLight as CalendarCircleIconLightDuotone, CalendarCircleIconRegular as CalendarCircleIconRegularDuotone, CalendarCircleIconThin as CalendarCircleIconThinDuotone } from "../static/duotone/c.js";
import { CalendarCircleIconLight as CalendarCircleIconLightSharp, CalendarCircleIconRegular as CalendarCircleIconRegularSharp, CalendarCircleIconSolid as CalendarCircleIconSolidSharp, CalendarCircleIconThin as CalendarCircleIconThinSharp } from "../static/sharp/c.js";
import { CalendarCircleIconLight as CalendarCircleIconLightSharpDuotone, CalendarCircleIconRegular as CalendarCircleIconRegularSharpDuotone, CalendarCircleIconSolid as CalendarCircleIconSolidSharpDuotone, CalendarCircleIconThin as CalendarCircleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarCircleIconLightClassic,
    "regular": CalendarCircleIconRegularClassic,
    "solid": CalendarCircleIconSolidClassic,
    "thin": CalendarCircleIconThinClassic,
  },
  "duotone": {
    "default": CalendarCircleIconDefaultDuotone,
    "light": CalendarCircleIconLightDuotone,
    "regular": CalendarCircleIconRegularDuotone,
    "thin": CalendarCircleIconThinDuotone,
  },
  "sharp": {
    "light": CalendarCircleIconLightSharp,
    "regular": CalendarCircleIconRegularSharp,
    "solid": CalendarCircleIconSolidSharp,
    "thin": CalendarCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarCircleIconLightSharpDuotone,
    "regular": CalendarCircleIconRegularSharpDuotone,
    "solid": CalendarCircleIconSolidSharpDuotone,
    "thin": CalendarCircleIconThinSharpDuotone,
  },
};

export const CalendarCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
