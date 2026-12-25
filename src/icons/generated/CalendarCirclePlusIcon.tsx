import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarCirclePlusIconLight as CalendarCirclePlusIconLightClassic, CalendarCirclePlusIconRegular as CalendarCirclePlusIconRegularClassic, CalendarCirclePlusIconSolid as CalendarCirclePlusIconSolidClassic, CalendarCirclePlusIconThin as CalendarCirclePlusIconThinClassic } from "../static/classic/c.js";
import { CalendarCirclePlusIconDefault as CalendarCirclePlusIconDefaultDuotone, CalendarCirclePlusIconLight as CalendarCirclePlusIconLightDuotone, CalendarCirclePlusIconRegular as CalendarCirclePlusIconRegularDuotone, CalendarCirclePlusIconThin as CalendarCirclePlusIconThinDuotone } from "../static/duotone/c.js";
import { CalendarCirclePlusIconLight as CalendarCirclePlusIconLightSharp, CalendarCirclePlusIconRegular as CalendarCirclePlusIconRegularSharp, CalendarCirclePlusIconSolid as CalendarCirclePlusIconSolidSharp, CalendarCirclePlusIconThin as CalendarCirclePlusIconThinSharp } from "../static/sharp/c.js";
import { CalendarCirclePlusIconLight as CalendarCirclePlusIconLightSharpDuotone, CalendarCirclePlusIconRegular as CalendarCirclePlusIconRegularSharpDuotone, CalendarCirclePlusIconSolid as CalendarCirclePlusIconSolidSharpDuotone, CalendarCirclePlusIconThin as CalendarCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarCirclePlusIconLightClassic,
    "regular": CalendarCirclePlusIconRegularClassic,
    "solid": CalendarCirclePlusIconSolidClassic,
    "thin": CalendarCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": CalendarCirclePlusIconDefaultDuotone,
    "light": CalendarCirclePlusIconLightDuotone,
    "regular": CalendarCirclePlusIconRegularDuotone,
    "thin": CalendarCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": CalendarCirclePlusIconLightSharp,
    "regular": CalendarCirclePlusIconRegularSharp,
    "solid": CalendarCirclePlusIconSolidSharp,
    "thin": CalendarCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarCirclePlusIconLightSharpDuotone,
    "regular": CalendarCirclePlusIconRegularSharpDuotone,
    "solid": CalendarCirclePlusIconSolidSharpDuotone,
    "thin": CalendarCirclePlusIconThinSharpDuotone,
  },
};

export const CalendarCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
