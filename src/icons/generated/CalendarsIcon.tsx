import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CalendarsIconLight as CalendarsIconLightClassic, CalendarsIconRegular as CalendarsIconRegularClassic, CalendarsIconSolid as CalendarsIconSolidClassic, CalendarsIconThin as CalendarsIconThinClassic } from "../static/classic/c.js";
import { CalendarsIconDefault as CalendarsIconDefaultDuotone, CalendarsIconLight as CalendarsIconLightDuotone, CalendarsIconRegular as CalendarsIconRegularDuotone, CalendarsIconThin as CalendarsIconThinDuotone } from "../static/duotone/c.js";
import { CalendarsIconLight as CalendarsIconLightSharp, CalendarsIconRegular as CalendarsIconRegularSharp, CalendarsIconSolid as CalendarsIconSolidSharp, CalendarsIconThin as CalendarsIconThinSharp } from "../static/sharp/c.js";
import { CalendarsIconLight as CalendarsIconLightSharpDuotone, CalendarsIconRegular as CalendarsIconRegularSharpDuotone, CalendarsIconSolid as CalendarsIconSolidSharpDuotone, CalendarsIconThin as CalendarsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CalendarsIconLightClassic,
    "regular": CalendarsIconRegularClassic,
    "solid": CalendarsIconSolidClassic,
    "thin": CalendarsIconThinClassic,
  },
  "duotone": {
    "default": CalendarsIconDefaultDuotone,
    "light": CalendarsIconLightDuotone,
    "regular": CalendarsIconRegularDuotone,
    "thin": CalendarsIconThinDuotone,
  },
  "sharp": {
    "light": CalendarsIconLightSharp,
    "regular": CalendarsIconRegularSharp,
    "solid": CalendarsIconSolidSharp,
    "thin": CalendarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CalendarsIconLightSharpDuotone,
    "regular": CalendarsIconRegularSharpDuotone,
    "solid": CalendarsIconSolidSharpDuotone,
    "thin": CalendarsIconThinSharpDuotone,
  },
};

export const CalendarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
