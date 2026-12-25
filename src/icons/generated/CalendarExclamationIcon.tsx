import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarExclamationIconLight as CalendarExclamationIconLightClassic, CalendarExclamationIconRegular as CalendarExclamationIconRegularClassic, CalendarExclamationIconSolid as CalendarExclamationIconSolidClassic, CalendarExclamationIconThin as CalendarExclamationIconThinClassic } from "../static/classic/c.js";
import { CalendarExclamationIconDefault as CalendarExclamationIconDefaultDuotone, CalendarExclamationIconLight as CalendarExclamationIconLightDuotone, CalendarExclamationIconRegular as CalendarExclamationIconRegularDuotone, CalendarExclamationIconThin as CalendarExclamationIconThinDuotone } from "../static/duotone/c.js";
import { CalendarExclamationIconLight as CalendarExclamationIconLightSharp, CalendarExclamationIconRegular as CalendarExclamationIconRegularSharp, CalendarExclamationIconSolid as CalendarExclamationIconSolidSharp, CalendarExclamationIconThin as CalendarExclamationIconThinSharp } from "../static/sharp/c.js";
import { CalendarExclamationIconLight as CalendarExclamationIconLightSharpDuotone, CalendarExclamationIconRegular as CalendarExclamationIconRegularSharpDuotone, CalendarExclamationIconSolid as CalendarExclamationIconSolidSharpDuotone, CalendarExclamationIconThin as CalendarExclamationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarExclamationIconLightClassic,
    "regular": CalendarExclamationIconRegularClassic,
    "solid": CalendarExclamationIconSolidClassic,
    "thin": CalendarExclamationIconThinClassic,
  },
  "duotone": {
    "default": CalendarExclamationIconDefaultDuotone,
    "light": CalendarExclamationIconLightDuotone,
    "regular": CalendarExclamationIconRegularDuotone,
    "thin": CalendarExclamationIconThinDuotone,
  },
  "sharp": {
    "light": CalendarExclamationIconLightSharp,
    "regular": CalendarExclamationIconRegularSharp,
    "solid": CalendarExclamationIconSolidSharp,
    "thin": CalendarExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarExclamationIconLightSharpDuotone,
    "regular": CalendarExclamationIconRegularSharpDuotone,
    "solid": CalendarExclamationIconSolidSharpDuotone,
    "thin": CalendarExclamationIconThinSharpDuotone,
  },
};

export const CalendarExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
