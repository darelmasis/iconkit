import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarLinesIconLight as CalendarLinesIconLightClassic, CalendarLinesIconRegular as CalendarLinesIconRegularClassic, CalendarLinesIconSolid as CalendarLinesIconSolidClassic, CalendarLinesIconThin as CalendarLinesIconThinClassic } from "../static/classic/c.js";
import { CalendarLinesIconDefault as CalendarLinesIconDefaultDuotone, CalendarLinesIconLight as CalendarLinesIconLightDuotone, CalendarLinesIconRegular as CalendarLinesIconRegularDuotone, CalendarLinesIconThin as CalendarLinesIconThinDuotone } from "../static/duotone/c.js";
import { CalendarLinesIconLight as CalendarLinesIconLightSharp, CalendarLinesIconRegular as CalendarLinesIconRegularSharp, CalendarLinesIconSolid as CalendarLinesIconSolidSharp, CalendarLinesIconThin as CalendarLinesIconThinSharp } from "../static/sharp/c.js";
import { CalendarLinesIconLight as CalendarLinesIconLightSharpDuotone, CalendarLinesIconRegular as CalendarLinesIconRegularSharpDuotone, CalendarLinesIconSolid as CalendarLinesIconSolidSharpDuotone, CalendarLinesIconThin as CalendarLinesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarLinesIconLightClassic,
    "regular": CalendarLinesIconRegularClassic,
    "solid": CalendarLinesIconSolidClassic,
    "thin": CalendarLinesIconThinClassic,
  },
  "duotone": {
    "default": CalendarLinesIconDefaultDuotone,
    "light": CalendarLinesIconLightDuotone,
    "regular": CalendarLinesIconRegularDuotone,
    "thin": CalendarLinesIconThinDuotone,
  },
  "sharp": {
    "light": CalendarLinesIconLightSharp,
    "regular": CalendarLinesIconRegularSharp,
    "solid": CalendarLinesIconSolidSharp,
    "thin": CalendarLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarLinesIconLightSharpDuotone,
    "regular": CalendarLinesIconRegularSharpDuotone,
    "solid": CalendarLinesIconSolidSharpDuotone,
    "thin": CalendarLinesIconThinSharpDuotone,
  },
};

export const CalendarLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
