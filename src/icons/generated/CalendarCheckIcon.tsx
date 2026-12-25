import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarCheckIconLight as CalendarCheckIconLightClassic, CalendarCheckIconRegular as CalendarCheckIconRegularClassic, CalendarCheckIconSolid as CalendarCheckIconSolidClassic, CalendarCheckIconThin as CalendarCheckIconThinClassic } from "../static/classic/c.js";
import { CalendarCheckIconDefault as CalendarCheckIconDefaultDuotone, CalendarCheckIconLight as CalendarCheckIconLightDuotone, CalendarCheckIconRegular as CalendarCheckIconRegularDuotone, CalendarCheckIconThin as CalendarCheckIconThinDuotone } from "../static/duotone/c.js";
import { CalendarCheckIconLight as CalendarCheckIconLightSharp, CalendarCheckIconRegular as CalendarCheckIconRegularSharp, CalendarCheckIconSolid as CalendarCheckIconSolidSharp, CalendarCheckIconThin as CalendarCheckIconThinSharp } from "../static/sharp/c.js";
import { CalendarCheckIconLight as CalendarCheckIconLightSharpDuotone, CalendarCheckIconRegular as CalendarCheckIconRegularSharpDuotone, CalendarCheckIconSolid as CalendarCheckIconSolidSharpDuotone, CalendarCheckIconThin as CalendarCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CalendarCheckIconDuoSemibold as CalendarCheckIconDuoSemiboldUtility, CalendarCheckIconFillSemibold as CalendarCheckIconFillSemiboldUtility, CalendarCheckIconSemibold as CalendarCheckIconSemiboldUtility } from "../static/utility/c.js";
import { CalendarCheckIconSemibold as CalendarCheckIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarCheckIconLightClassic,
    "regular": CalendarCheckIconRegularClassic,
    "solid": CalendarCheckIconSolidClassic,
    "thin": CalendarCheckIconThinClassic,
  },
  "duotone": {
    "default": CalendarCheckIconDefaultDuotone,
    "light": CalendarCheckIconLightDuotone,
    "regular": CalendarCheckIconRegularDuotone,
    "thin": CalendarCheckIconThinDuotone,
  },
  "sharp": {
    "light": CalendarCheckIconLightSharp,
    "regular": CalendarCheckIconRegularSharp,
    "solid": CalendarCheckIconSolidSharp,
    "thin": CalendarCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarCheckIconLightSharpDuotone,
    "regular": CalendarCheckIconRegularSharpDuotone,
    "solid": CalendarCheckIconSolidSharpDuotone,
    "thin": CalendarCheckIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CalendarCheckIconDuoSemiboldUtility,
    "fill-semibold": CalendarCheckIconFillSemiboldUtility,
    "semibold": CalendarCheckIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CalendarCheckIconSemiboldWhiteboard,
  },
};

export const CalendarCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
