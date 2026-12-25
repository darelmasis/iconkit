import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarCircleExclamationIconLight as CalendarCircleExclamationIconLightClassic, CalendarCircleExclamationIconRegular as CalendarCircleExclamationIconRegularClassic, CalendarCircleExclamationIconSolid as CalendarCircleExclamationIconSolidClassic, CalendarCircleExclamationIconThin as CalendarCircleExclamationIconThinClassic } from "../static/classic/c.js";
import { CalendarCircleExclamationIconDefault as CalendarCircleExclamationIconDefaultDuotone, CalendarCircleExclamationIconLight as CalendarCircleExclamationIconLightDuotone, CalendarCircleExclamationIconRegular as CalendarCircleExclamationIconRegularDuotone, CalendarCircleExclamationIconThin as CalendarCircleExclamationIconThinDuotone } from "../static/duotone/c.js";
import { CalendarCircleExclamationIconLight as CalendarCircleExclamationIconLightSharp, CalendarCircleExclamationIconRegular as CalendarCircleExclamationIconRegularSharp, CalendarCircleExclamationIconSolid as CalendarCircleExclamationIconSolidSharp, CalendarCircleExclamationIconThin as CalendarCircleExclamationIconThinSharp } from "../static/sharp/c.js";
import { CalendarCircleExclamationIconLight as CalendarCircleExclamationIconLightSharpDuotone, CalendarCircleExclamationIconRegular as CalendarCircleExclamationIconRegularSharpDuotone, CalendarCircleExclamationIconSolid as CalendarCircleExclamationIconSolidSharpDuotone, CalendarCircleExclamationIconThin as CalendarCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarCircleExclamationIconLightClassic,
    "regular": CalendarCircleExclamationIconRegularClassic,
    "solid": CalendarCircleExclamationIconSolidClassic,
    "thin": CalendarCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": CalendarCircleExclamationIconDefaultDuotone,
    "light": CalendarCircleExclamationIconLightDuotone,
    "regular": CalendarCircleExclamationIconRegularDuotone,
    "thin": CalendarCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": CalendarCircleExclamationIconLightSharp,
    "regular": CalendarCircleExclamationIconRegularSharp,
    "solid": CalendarCircleExclamationIconSolidSharp,
    "thin": CalendarCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarCircleExclamationIconLightSharpDuotone,
    "regular": CalendarCircleExclamationIconRegularSharpDuotone,
    "solid": CalendarCircleExclamationIconSolidSharpDuotone,
    "thin": CalendarCircleExclamationIconThinSharpDuotone,
  },
};

export const CalendarCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
