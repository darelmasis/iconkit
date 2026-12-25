import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SunriseIconLight as SunriseIconLightClassic, SunriseIconRegular as SunriseIconRegularClassic, SunriseIconSolid as SunriseIconSolidClassic, SunriseIconThin as SunriseIconThinClassic } from "../static/classic/s.js";
import { SunriseIconDefault as SunriseIconDefaultDuotone, SunriseIconLight as SunriseIconLightDuotone, SunriseIconRegular as SunriseIconRegularDuotone, SunriseIconThin as SunriseIconThinDuotone } from "../static/duotone/s.js";
import { SunriseIconLight as SunriseIconLightSharp, SunriseIconRegular as SunriseIconRegularSharp, SunriseIconSolid as SunriseIconSolidSharp, SunriseIconThin as SunriseIconThinSharp } from "../static/sharp/s.js";
import { SunriseIconLight as SunriseIconLightSharpDuotone, SunriseIconRegular as SunriseIconRegularSharpDuotone, SunriseIconSolid as SunriseIconSolidSharpDuotone, SunriseIconThin as SunriseIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SunriseIconLightClassic,
    "regular": SunriseIconRegularClassic,
    "solid": SunriseIconSolidClassic,
    "thin": SunriseIconThinClassic,
  },
  "duotone": {
    "default": SunriseIconDefaultDuotone,
    "light": SunriseIconLightDuotone,
    "regular": SunriseIconRegularDuotone,
    "thin": SunriseIconThinDuotone,
  },
  "sharp": {
    "light": SunriseIconLightSharp,
    "regular": SunriseIconRegularSharp,
    "solid": SunriseIconSolidSharp,
    "thin": SunriseIconThinSharp,
  },
  "sharp-duotone": {
    "light": SunriseIconLightSharpDuotone,
    "regular": SunriseIconRegularSharpDuotone,
    "solid": SunriseIconSolidSharpDuotone,
    "thin": SunriseIconThinSharpDuotone,
  },
};

export const SunriseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
