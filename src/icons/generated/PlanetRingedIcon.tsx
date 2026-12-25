import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlanetRingedIconLight as PlanetRingedIconLightClassic, PlanetRingedIconRegular as PlanetRingedIconRegularClassic, PlanetRingedIconSolid as PlanetRingedIconSolidClassic, PlanetRingedIconThin as PlanetRingedIconThinClassic } from "../static/classic/p.js";
import { PlanetRingedIconDefault as PlanetRingedIconDefaultDuotone, PlanetRingedIconLight as PlanetRingedIconLightDuotone, PlanetRingedIconRegular as PlanetRingedIconRegularDuotone, PlanetRingedIconThin as PlanetRingedIconThinDuotone } from "../static/duotone/p.js";
import { PlanetRingedIconLight as PlanetRingedIconLightSharp, PlanetRingedIconRegular as PlanetRingedIconRegularSharp, PlanetRingedIconSolid as PlanetRingedIconSolidSharp, PlanetRingedIconThin as PlanetRingedIconThinSharp } from "../static/sharp/p.js";
import { PlanetRingedIconLight as PlanetRingedIconLightSharpDuotone, PlanetRingedIconRegular as PlanetRingedIconRegularSharpDuotone, PlanetRingedIconSolid as PlanetRingedIconSolidSharpDuotone, PlanetRingedIconThin as PlanetRingedIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlanetRingedIconLightClassic,
    "regular": PlanetRingedIconRegularClassic,
    "solid": PlanetRingedIconSolidClassic,
    "thin": PlanetRingedIconThinClassic,
  },
  "duotone": {
    "default": PlanetRingedIconDefaultDuotone,
    "light": PlanetRingedIconLightDuotone,
    "regular": PlanetRingedIconRegularDuotone,
    "thin": PlanetRingedIconThinDuotone,
  },
  "sharp": {
    "light": PlanetRingedIconLightSharp,
    "regular": PlanetRingedIconRegularSharp,
    "solid": PlanetRingedIconSolidSharp,
    "thin": PlanetRingedIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlanetRingedIconLightSharpDuotone,
    "regular": PlanetRingedIconRegularSharpDuotone,
    "solid": PlanetRingedIconSolidSharpDuotone,
    "thin": PlanetRingedIconThinSharpDuotone,
  },
};

export const PlanetRingedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
