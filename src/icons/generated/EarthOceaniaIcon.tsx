import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarthOceaniaIconLight as EarthOceaniaIconLightClassic, EarthOceaniaIconRegular as EarthOceaniaIconRegularClassic, EarthOceaniaIconSolid as EarthOceaniaIconSolidClassic, EarthOceaniaIconThin as EarthOceaniaIconThinClassic } from "../static/classic/e.js";
import { EarthOceaniaIconDefault as EarthOceaniaIconDefaultDuotone, EarthOceaniaIconLight as EarthOceaniaIconLightDuotone, EarthOceaniaIconRegular as EarthOceaniaIconRegularDuotone, EarthOceaniaIconThin as EarthOceaniaIconThinDuotone } from "../static/duotone/e.js";
import { EarthOceaniaIconLight as EarthOceaniaIconLightSharp, EarthOceaniaIconRegular as EarthOceaniaIconRegularSharp, EarthOceaniaIconSolid as EarthOceaniaIconSolidSharp, EarthOceaniaIconThin as EarthOceaniaIconThinSharp } from "../static/sharp/e.js";
import { EarthOceaniaIconLight as EarthOceaniaIconLightSharpDuotone, EarthOceaniaIconRegular as EarthOceaniaIconRegularSharpDuotone, EarthOceaniaIconSolid as EarthOceaniaIconSolidSharpDuotone, EarthOceaniaIconThin as EarthOceaniaIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarthOceaniaIconLightClassic,
    "regular": EarthOceaniaIconRegularClassic,
    "solid": EarthOceaniaIconSolidClassic,
    "thin": EarthOceaniaIconThinClassic,
  },
  "duotone": {
    "default": EarthOceaniaIconDefaultDuotone,
    "light": EarthOceaniaIconLightDuotone,
    "regular": EarthOceaniaIconRegularDuotone,
    "thin": EarthOceaniaIconThinDuotone,
  },
  "sharp": {
    "light": EarthOceaniaIconLightSharp,
    "regular": EarthOceaniaIconRegularSharp,
    "solid": EarthOceaniaIconSolidSharp,
    "thin": EarthOceaniaIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarthOceaniaIconLightSharpDuotone,
    "regular": EarthOceaniaIconRegularSharpDuotone,
    "solid": EarthOceaniaIconSolidSharpDuotone,
    "thin": EarthOceaniaIconThinSharpDuotone,
  },
};

export const EarthOceaniaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
