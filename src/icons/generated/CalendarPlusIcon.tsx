import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarPlusIconLight as CalendarPlusIconLightClassic, CalendarPlusIconRegular as CalendarPlusIconRegularClassic, CalendarPlusIconSolid as CalendarPlusIconSolidClassic, CalendarPlusIconThin as CalendarPlusIconThinClassic } from "../static/classic/c.js";
import { CalendarPlusIconDefault as CalendarPlusIconDefaultDuotone, CalendarPlusIconLight as CalendarPlusIconLightDuotone, CalendarPlusIconRegular as CalendarPlusIconRegularDuotone, CalendarPlusIconThin as CalendarPlusIconThinDuotone } from "../static/duotone/c.js";
import { CalendarPlusIconLight as CalendarPlusIconLightSharp, CalendarPlusIconRegular as CalendarPlusIconRegularSharp, CalendarPlusIconSolid as CalendarPlusIconSolidSharp, CalendarPlusIconThin as CalendarPlusIconThinSharp } from "../static/sharp/c.js";
import { CalendarPlusIconLight as CalendarPlusIconLightSharpDuotone, CalendarPlusIconRegular as CalendarPlusIconRegularSharpDuotone, CalendarPlusIconSolid as CalendarPlusIconSolidSharpDuotone, CalendarPlusIconThin as CalendarPlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CalendarPlusIconDuoSemibold as CalendarPlusIconDuoSemiboldUtility, CalendarPlusIconFillSemibold as CalendarPlusIconFillSemiboldUtility, CalendarPlusIconSemibold as CalendarPlusIconSemiboldUtility } from "../static/utility/c.js";
import { CalendarPlusIconSemibold as CalendarPlusIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarPlusIconLightClassic,
    "regular": CalendarPlusIconRegularClassic,
    "solid": CalendarPlusIconSolidClassic,
    "thin": CalendarPlusIconThinClassic,
  },
  "duotone": {
    "default": CalendarPlusIconDefaultDuotone,
    "light": CalendarPlusIconLightDuotone,
    "regular": CalendarPlusIconRegularDuotone,
    "thin": CalendarPlusIconThinDuotone,
  },
  "sharp": {
    "light": CalendarPlusIconLightSharp,
    "regular": CalendarPlusIconRegularSharp,
    "solid": CalendarPlusIconSolidSharp,
    "thin": CalendarPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarPlusIconLightSharpDuotone,
    "regular": CalendarPlusIconRegularSharpDuotone,
    "solid": CalendarPlusIconSolidSharpDuotone,
    "thin": CalendarPlusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CalendarPlusIconDuoSemiboldUtility,
    "fill-semibold": CalendarPlusIconFillSemiboldUtility,
    "semibold": CalendarPlusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CalendarPlusIconSemiboldWhiteboard,
  },
};

export const CalendarPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
