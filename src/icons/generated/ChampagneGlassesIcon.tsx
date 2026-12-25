import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChampagneGlassesIconLight as ChampagneGlassesIconLightClassic, ChampagneGlassesIconRegular as ChampagneGlassesIconRegularClassic, ChampagneGlassesIconSolid as ChampagneGlassesIconSolidClassic, ChampagneGlassesIconThin as ChampagneGlassesIconThinClassic } from "../static/classic/c.js";
import { ChampagneGlassesIconDefault as ChampagneGlassesIconDefaultDuotone, ChampagneGlassesIconLight as ChampagneGlassesIconLightDuotone, ChampagneGlassesIconRegular as ChampagneGlassesIconRegularDuotone, ChampagneGlassesIconThin as ChampagneGlassesIconThinDuotone } from "../static/duotone/c.js";
import { ChampagneGlassesIconLight as ChampagneGlassesIconLightSharp, ChampagneGlassesIconRegular as ChampagneGlassesIconRegularSharp, ChampagneGlassesIconSolid as ChampagneGlassesIconSolidSharp, ChampagneGlassesIconThin as ChampagneGlassesIconThinSharp } from "../static/sharp/c.js";
import { ChampagneGlassesIconLight as ChampagneGlassesIconLightSharpDuotone, ChampagneGlassesIconRegular as ChampagneGlassesIconRegularSharpDuotone, ChampagneGlassesIconSolid as ChampagneGlassesIconSolidSharpDuotone, ChampagneGlassesIconThin as ChampagneGlassesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChampagneGlassesIconLightClassic,
    "regular": ChampagneGlassesIconRegularClassic,
    "solid": ChampagneGlassesIconSolidClassic,
    "thin": ChampagneGlassesIconThinClassic,
  },
  "duotone": {
    "default": ChampagneGlassesIconDefaultDuotone,
    "light": ChampagneGlassesIconLightDuotone,
    "regular": ChampagneGlassesIconRegularDuotone,
    "thin": ChampagneGlassesIconThinDuotone,
  },
  "sharp": {
    "light": ChampagneGlassesIconLightSharp,
    "regular": ChampagneGlassesIconRegularSharp,
    "solid": ChampagneGlassesIconSolidSharp,
    "thin": ChampagneGlassesIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChampagneGlassesIconLightSharpDuotone,
    "regular": ChampagneGlassesIconRegularSharpDuotone,
    "solid": ChampagneGlassesIconSolidSharpDuotone,
    "thin": ChampagneGlassesIconThinSharpDuotone,
  },
};

export const ChampagneGlassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
