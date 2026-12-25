import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarLinesPenIconLight as CalendarLinesPenIconLightClassic, CalendarLinesPenIconRegular as CalendarLinesPenIconRegularClassic, CalendarLinesPenIconSolid as CalendarLinesPenIconSolidClassic, CalendarLinesPenIconThin as CalendarLinesPenIconThinClassic } from "../static/classic/c.js";
import { CalendarLinesPenIconDefault as CalendarLinesPenIconDefaultDuotone, CalendarLinesPenIconLight as CalendarLinesPenIconLightDuotone, CalendarLinesPenIconRegular as CalendarLinesPenIconRegularDuotone, CalendarLinesPenIconThin as CalendarLinesPenIconThinDuotone } from "../static/duotone/c.js";
import { CalendarLinesPenIconLight as CalendarLinesPenIconLightSharp, CalendarLinesPenIconRegular as CalendarLinesPenIconRegularSharp, CalendarLinesPenIconSolid as CalendarLinesPenIconSolidSharp, CalendarLinesPenIconThin as CalendarLinesPenIconThinSharp } from "../static/sharp/c.js";
import { CalendarLinesPenIconLight as CalendarLinesPenIconLightSharpDuotone, CalendarLinesPenIconRegular as CalendarLinesPenIconRegularSharpDuotone, CalendarLinesPenIconSolid as CalendarLinesPenIconSolidSharpDuotone, CalendarLinesPenIconThin as CalendarLinesPenIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarLinesPenIconLightClassic,
    "regular": CalendarLinesPenIconRegularClassic,
    "solid": CalendarLinesPenIconSolidClassic,
    "thin": CalendarLinesPenIconThinClassic,
  },
  "duotone": {
    "default": CalendarLinesPenIconDefaultDuotone,
    "light": CalendarLinesPenIconLightDuotone,
    "regular": CalendarLinesPenIconRegularDuotone,
    "thin": CalendarLinesPenIconThinDuotone,
  },
  "sharp": {
    "light": CalendarLinesPenIconLightSharp,
    "regular": CalendarLinesPenIconRegularSharp,
    "solid": CalendarLinesPenIconSolidSharp,
    "thin": CalendarLinesPenIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarLinesPenIconLightSharpDuotone,
    "regular": CalendarLinesPenIconRegularSharpDuotone,
    "solid": CalendarLinesPenIconSolidSharpDuotone,
    "thin": CalendarLinesPenIconThinSharpDuotone,
  },
};

export const CalendarLinesPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
