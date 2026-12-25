import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarHeartIconLight as CalendarHeartIconLightClassic, CalendarHeartIconRegular as CalendarHeartIconRegularClassic, CalendarHeartIconSolid as CalendarHeartIconSolidClassic, CalendarHeartIconThin as CalendarHeartIconThinClassic } from "../static/classic/c.js";
import { CalendarHeartIconDefault as CalendarHeartIconDefaultDuotone, CalendarHeartIconLight as CalendarHeartIconLightDuotone, CalendarHeartIconRegular as CalendarHeartIconRegularDuotone, CalendarHeartIconThin as CalendarHeartIconThinDuotone } from "../static/duotone/c.js";
import { CalendarHeartIconLight as CalendarHeartIconLightSharp, CalendarHeartIconRegular as CalendarHeartIconRegularSharp, CalendarHeartIconSolid as CalendarHeartIconSolidSharp, CalendarHeartIconThin as CalendarHeartIconThinSharp } from "../static/sharp/c.js";
import { CalendarHeartIconLight as CalendarHeartIconLightSharpDuotone, CalendarHeartIconRegular as CalendarHeartIconRegularSharpDuotone, CalendarHeartIconSolid as CalendarHeartIconSolidSharpDuotone, CalendarHeartIconThin as CalendarHeartIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarHeartIconLightClassic,
    "regular": CalendarHeartIconRegularClassic,
    "solid": CalendarHeartIconSolidClassic,
    "thin": CalendarHeartIconThinClassic,
  },
  "duotone": {
    "default": CalendarHeartIconDefaultDuotone,
    "light": CalendarHeartIconLightDuotone,
    "regular": CalendarHeartIconRegularDuotone,
    "thin": CalendarHeartIconThinDuotone,
  },
  "sharp": {
    "light": CalendarHeartIconLightSharp,
    "regular": CalendarHeartIconRegularSharp,
    "solid": CalendarHeartIconSolidSharp,
    "thin": CalendarHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarHeartIconLightSharpDuotone,
    "regular": CalendarHeartIconRegularSharpDuotone,
    "solid": CalendarHeartIconSolidSharpDuotone,
    "thin": CalendarHeartIconThinSharpDuotone,
  },
};

export const CalendarHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
