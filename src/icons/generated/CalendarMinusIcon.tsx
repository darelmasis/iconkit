import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarMinusIconLight as CalendarMinusIconLightClassic, CalendarMinusIconRegular as CalendarMinusIconRegularClassic, CalendarMinusIconSolid as CalendarMinusIconSolidClassic, CalendarMinusIconThin as CalendarMinusIconThinClassic } from "../static/classic/c.js";
import { CalendarMinusIconDefault as CalendarMinusIconDefaultDuotone, CalendarMinusIconLight as CalendarMinusIconLightDuotone, CalendarMinusIconRegular as CalendarMinusIconRegularDuotone, CalendarMinusIconThin as CalendarMinusIconThinDuotone } from "../static/duotone/c.js";
import { CalendarMinusIconLight as CalendarMinusIconLightSharp, CalendarMinusIconRegular as CalendarMinusIconRegularSharp, CalendarMinusIconSolid as CalendarMinusIconSolidSharp, CalendarMinusIconThin as CalendarMinusIconThinSharp } from "../static/sharp/c.js";
import { CalendarMinusIconLight as CalendarMinusIconLightSharpDuotone, CalendarMinusIconRegular as CalendarMinusIconRegularSharpDuotone, CalendarMinusIconSolid as CalendarMinusIconSolidSharpDuotone, CalendarMinusIconThin as CalendarMinusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarMinusIconLightClassic,
    "regular": CalendarMinusIconRegularClassic,
    "solid": CalendarMinusIconSolidClassic,
    "thin": CalendarMinusIconThinClassic,
  },
  "duotone": {
    "default": CalendarMinusIconDefaultDuotone,
    "light": CalendarMinusIconLightDuotone,
    "regular": CalendarMinusIconRegularDuotone,
    "thin": CalendarMinusIconThinDuotone,
  },
  "sharp": {
    "light": CalendarMinusIconLightSharp,
    "regular": CalendarMinusIconRegularSharp,
    "solid": CalendarMinusIconSolidSharp,
    "thin": CalendarMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarMinusIconLightSharpDuotone,
    "regular": CalendarMinusIconRegularSharpDuotone,
    "solid": CalendarMinusIconSolidSharpDuotone,
    "thin": CalendarMinusIconThinSharpDuotone,
  },
};

export const CalendarMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
