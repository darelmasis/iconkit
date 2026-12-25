import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SolarSystemIconLight as SolarSystemIconLightClassic, SolarSystemIconRegular as SolarSystemIconRegularClassic, SolarSystemIconSolid as SolarSystemIconSolidClassic, SolarSystemIconThin as SolarSystemIconThinClassic } from "../static/classic/s.js";
import { SolarSystemIconDefault as SolarSystemIconDefaultDuotone, SolarSystemIconLight as SolarSystemIconLightDuotone, SolarSystemIconRegular as SolarSystemIconRegularDuotone, SolarSystemIconThin as SolarSystemIconThinDuotone } from "../static/duotone/s.js";
import { SolarSystemIconLight as SolarSystemIconLightSharp, SolarSystemIconRegular as SolarSystemIconRegularSharp, SolarSystemIconSolid as SolarSystemIconSolidSharp, SolarSystemIconThin as SolarSystemIconThinSharp } from "../static/sharp/s.js";
import { SolarSystemIconLight as SolarSystemIconLightSharpDuotone, SolarSystemIconRegular as SolarSystemIconRegularSharpDuotone, SolarSystemIconSolid as SolarSystemIconSolidSharpDuotone, SolarSystemIconThin as SolarSystemIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SolarSystemIconLightClassic,
    "regular": SolarSystemIconRegularClassic,
    "solid": SolarSystemIconSolidClassic,
    "thin": SolarSystemIconThinClassic,
  },
  "duotone": {
    "default": SolarSystemIconDefaultDuotone,
    "light": SolarSystemIconLightDuotone,
    "regular": SolarSystemIconRegularDuotone,
    "thin": SolarSystemIconThinDuotone,
  },
  "sharp": {
    "light": SolarSystemIconLightSharp,
    "regular": SolarSystemIconRegularSharp,
    "solid": SolarSystemIconSolidSharp,
    "thin": SolarSystemIconThinSharp,
  },
  "sharp-duotone": {
    "light": SolarSystemIconLightSharpDuotone,
    "regular": SolarSystemIconRegularSharpDuotone,
    "solid": SolarSystemIconSolidSharpDuotone,
    "thin": SolarSystemIconThinSharpDuotone,
  },
};

export const SolarSystemIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
