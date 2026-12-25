import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SunPlantWiltIconLight as SunPlantWiltIconLightClassic, SunPlantWiltIconRegular as SunPlantWiltIconRegularClassic, SunPlantWiltIconSolid as SunPlantWiltIconSolidClassic, SunPlantWiltIconThin as SunPlantWiltIconThinClassic } from "../static/classic/s.js";
import { SunPlantWiltIconDefault as SunPlantWiltIconDefaultDuotone, SunPlantWiltIconLight as SunPlantWiltIconLightDuotone, SunPlantWiltIconRegular as SunPlantWiltIconRegularDuotone, SunPlantWiltIconThin as SunPlantWiltIconThinDuotone } from "../static/duotone/s.js";
import { SunPlantWiltIconLight as SunPlantWiltIconLightSharp, SunPlantWiltIconRegular as SunPlantWiltIconRegularSharp, SunPlantWiltIconSolid as SunPlantWiltIconSolidSharp, SunPlantWiltIconThin as SunPlantWiltIconThinSharp } from "../static/sharp/s.js";
import { SunPlantWiltIconLight as SunPlantWiltIconLightSharpDuotone, SunPlantWiltIconRegular as SunPlantWiltIconRegularSharpDuotone, SunPlantWiltIconSolid as SunPlantWiltIconSolidSharpDuotone, SunPlantWiltIconThin as SunPlantWiltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SunPlantWiltIconLightClassic,
    "regular": SunPlantWiltIconRegularClassic,
    "solid": SunPlantWiltIconSolidClassic,
    "thin": SunPlantWiltIconThinClassic,
  },
  "duotone": {
    "default": SunPlantWiltIconDefaultDuotone,
    "light": SunPlantWiltIconLightDuotone,
    "regular": SunPlantWiltIconRegularDuotone,
    "thin": SunPlantWiltIconThinDuotone,
  },
  "sharp": {
    "light": SunPlantWiltIconLightSharp,
    "regular": SunPlantWiltIconRegularSharp,
    "solid": SunPlantWiltIconSolidSharp,
    "thin": SunPlantWiltIconThinSharp,
  },
  "sharp-duotone": {
    "light": SunPlantWiltIconLightSharpDuotone,
    "regular": SunPlantWiltIconRegularSharpDuotone,
    "solid": SunPlantWiltIconSolidSharpDuotone,
    "thin": SunPlantWiltIconThinSharpDuotone,
  },
};

export const SunPlantWiltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
