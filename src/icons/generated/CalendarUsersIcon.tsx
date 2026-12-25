import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarUsersIconLight as CalendarUsersIconLightClassic, CalendarUsersIconRegular as CalendarUsersIconRegularClassic, CalendarUsersIconSolid as CalendarUsersIconSolidClassic, CalendarUsersIconThin as CalendarUsersIconThinClassic } from "../static/classic/c.js";
import { CalendarUsersIconDefault as CalendarUsersIconDefaultDuotone, CalendarUsersIconLight as CalendarUsersIconLightDuotone, CalendarUsersIconRegular as CalendarUsersIconRegularDuotone, CalendarUsersIconThin as CalendarUsersIconThinDuotone } from "../static/duotone/c.js";
import { CalendarUsersIconLight as CalendarUsersIconLightSharp, CalendarUsersIconRegular as CalendarUsersIconRegularSharp, CalendarUsersIconSolid as CalendarUsersIconSolidSharp, CalendarUsersIconThin as CalendarUsersIconThinSharp } from "../static/sharp/c.js";
import { CalendarUsersIconLight as CalendarUsersIconLightSharpDuotone, CalendarUsersIconRegular as CalendarUsersIconRegularSharpDuotone, CalendarUsersIconSolid as CalendarUsersIconSolidSharpDuotone, CalendarUsersIconThin as CalendarUsersIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarUsersIconLightClassic,
    "regular": CalendarUsersIconRegularClassic,
    "solid": CalendarUsersIconSolidClassic,
    "thin": CalendarUsersIconThinClassic,
  },
  "duotone": {
    "default": CalendarUsersIconDefaultDuotone,
    "light": CalendarUsersIconLightDuotone,
    "regular": CalendarUsersIconRegularDuotone,
    "thin": CalendarUsersIconThinDuotone,
  },
  "sharp": {
    "light": CalendarUsersIconLightSharp,
    "regular": CalendarUsersIconRegularSharp,
    "solid": CalendarUsersIconSolidSharp,
    "thin": CalendarUsersIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarUsersIconLightSharpDuotone,
    "regular": CalendarUsersIconRegularSharpDuotone,
    "solid": CalendarUsersIconSolidSharpDuotone,
    "thin": CalendarUsersIconThinSharpDuotone,
  },
};

export const CalendarUsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
