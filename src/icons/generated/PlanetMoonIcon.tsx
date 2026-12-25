import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlanetMoonIconLight as PlanetMoonIconLightClassic, PlanetMoonIconRegular as PlanetMoonIconRegularClassic, PlanetMoonIconSolid as PlanetMoonIconSolidClassic, PlanetMoonIconThin as PlanetMoonIconThinClassic } from "../static/classic/p.js";
import { PlanetMoonIconDefault as PlanetMoonIconDefaultDuotone, PlanetMoonIconLight as PlanetMoonIconLightDuotone, PlanetMoonIconRegular as PlanetMoonIconRegularDuotone, PlanetMoonIconThin as PlanetMoonIconThinDuotone } from "../static/duotone/p.js";
import { PlanetMoonIconLight as PlanetMoonIconLightSharp, PlanetMoonIconRegular as PlanetMoonIconRegularSharp, PlanetMoonIconSolid as PlanetMoonIconSolidSharp, PlanetMoonIconThin as PlanetMoonIconThinSharp } from "../static/sharp/p.js";
import { PlanetMoonIconLight as PlanetMoonIconLightSharpDuotone, PlanetMoonIconRegular as PlanetMoonIconRegularSharpDuotone, PlanetMoonIconSolid as PlanetMoonIconSolidSharpDuotone, PlanetMoonIconThin as PlanetMoonIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlanetMoonIconLightClassic,
    "regular": PlanetMoonIconRegularClassic,
    "solid": PlanetMoonIconSolidClassic,
    "thin": PlanetMoonIconThinClassic,
  },
  "duotone": {
    "default": PlanetMoonIconDefaultDuotone,
    "light": PlanetMoonIconLightDuotone,
    "regular": PlanetMoonIconRegularDuotone,
    "thin": PlanetMoonIconThinDuotone,
  },
  "sharp": {
    "light": PlanetMoonIconLightSharp,
    "regular": PlanetMoonIconRegularSharp,
    "solid": PlanetMoonIconSolidSharp,
    "thin": PlanetMoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlanetMoonIconLightSharpDuotone,
    "regular": PlanetMoonIconRegularSharpDuotone,
    "solid": PlanetMoonIconSolidSharpDuotone,
    "thin": PlanetMoonIconThinSharpDuotone,
  },
};

export const PlanetMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
