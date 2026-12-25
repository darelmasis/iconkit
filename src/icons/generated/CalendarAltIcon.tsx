import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarAltIconLight as CalendarAltIconLightClassic, CalendarAltIconRegular as CalendarAltIconRegularClassic, CalendarAltIconSolid as CalendarAltIconSolidClassic, CalendarAltIconThin as CalendarAltIconThinClassic } from "../static/classic/c.js";
import { CalendarAltIconDefault as CalendarAltIconDefaultDuotone, CalendarAltIconLight as CalendarAltIconLightDuotone, CalendarAltIconRegular as CalendarAltIconRegularDuotone, CalendarAltIconThin as CalendarAltIconThinDuotone } from "../static/duotone/c.js";
import { CalendarAltIconLight as CalendarAltIconLightSharp, CalendarAltIconRegular as CalendarAltIconRegularSharp, CalendarAltIconSolid as CalendarAltIconSolidSharp, CalendarAltIconThin as CalendarAltIconThinSharp } from "../static/sharp/c.js";
import { CalendarAltIconLight as CalendarAltIconLightSharpDuotone, CalendarAltIconRegular as CalendarAltIconRegularSharpDuotone, CalendarAltIconSolid as CalendarAltIconSolidSharpDuotone, CalendarAltIconThin as CalendarAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarAltIconLightClassic,
    "regular": CalendarAltIconRegularClassic,
    "solid": CalendarAltIconSolidClassic,
    "thin": CalendarAltIconThinClassic,
  },
  "duotone": {
    "default": CalendarAltIconDefaultDuotone,
    "light": CalendarAltIconLightDuotone,
    "regular": CalendarAltIconRegularDuotone,
    "thin": CalendarAltIconThinDuotone,
  },
  "sharp": {
    "light": CalendarAltIconLightSharp,
    "regular": CalendarAltIconRegularSharp,
    "solid": CalendarAltIconSolidSharp,
    "thin": CalendarAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarAltIconLightSharpDuotone,
    "regular": CalendarAltIconRegularSharpDuotone,
    "solid": CalendarAltIconSolidSharpDuotone,
    "thin": CalendarAltIconThinSharpDuotone,
  },
};

export const CalendarAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
