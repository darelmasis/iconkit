import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarImageIconLight as CalendarImageIconLightClassic, CalendarImageIconRegular as CalendarImageIconRegularClassic, CalendarImageIconSolid as CalendarImageIconSolidClassic, CalendarImageIconThin as CalendarImageIconThinClassic } from "../static/classic/c.js";
import { CalendarImageIconDefault as CalendarImageIconDefaultDuotone, CalendarImageIconLight as CalendarImageIconLightDuotone, CalendarImageIconRegular as CalendarImageIconRegularDuotone, CalendarImageIconThin as CalendarImageIconThinDuotone } from "../static/duotone/c.js";
import { CalendarImageIconLight as CalendarImageIconLightSharp, CalendarImageIconRegular as CalendarImageIconRegularSharp, CalendarImageIconSolid as CalendarImageIconSolidSharp, CalendarImageIconThin as CalendarImageIconThinSharp } from "../static/sharp/c.js";
import { CalendarImageIconLight as CalendarImageIconLightSharpDuotone, CalendarImageIconRegular as CalendarImageIconRegularSharpDuotone, CalendarImageIconSolid as CalendarImageIconSolidSharpDuotone, CalendarImageIconThin as CalendarImageIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarImageIconLightClassic,
    "regular": CalendarImageIconRegularClassic,
    "solid": CalendarImageIconSolidClassic,
    "thin": CalendarImageIconThinClassic,
  },
  "duotone": {
    "default": CalendarImageIconDefaultDuotone,
    "light": CalendarImageIconLightDuotone,
    "regular": CalendarImageIconRegularDuotone,
    "thin": CalendarImageIconThinDuotone,
  },
  "sharp": {
    "light": CalendarImageIconLightSharp,
    "regular": CalendarImageIconRegularSharp,
    "solid": CalendarImageIconSolidSharp,
    "thin": CalendarImageIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarImageIconLightSharpDuotone,
    "regular": CalendarImageIconRegularSharpDuotone,
    "solid": CalendarImageIconSolidSharpDuotone,
    "thin": CalendarImageIconThinSharpDuotone,
  },
};

export const CalendarImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
