import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChampagneGlassIconLight as ChampagneGlassIconLightClassic, ChampagneGlassIconRegular as ChampagneGlassIconRegularClassic, ChampagneGlassIconSolid as ChampagneGlassIconSolidClassic, ChampagneGlassIconThin as ChampagneGlassIconThinClassic } from "../static/classic/c.js";
import { ChampagneGlassIconDefault as ChampagneGlassIconDefaultDuotone, ChampagneGlassIconLight as ChampagneGlassIconLightDuotone, ChampagneGlassIconRegular as ChampagneGlassIconRegularDuotone, ChampagneGlassIconThin as ChampagneGlassIconThinDuotone } from "../static/duotone/c.js";
import { ChampagneGlassIconLight as ChampagneGlassIconLightSharp, ChampagneGlassIconRegular as ChampagneGlassIconRegularSharp, ChampagneGlassIconSolid as ChampagneGlassIconSolidSharp, ChampagneGlassIconThin as ChampagneGlassIconThinSharp } from "../static/sharp/c.js";
import { ChampagneGlassIconLight as ChampagneGlassIconLightSharpDuotone, ChampagneGlassIconRegular as ChampagneGlassIconRegularSharpDuotone, ChampagneGlassIconSolid as ChampagneGlassIconSolidSharpDuotone, ChampagneGlassIconThin as ChampagneGlassIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChampagneGlassIconLightClassic,
    "regular": ChampagneGlassIconRegularClassic,
    "solid": ChampagneGlassIconSolidClassic,
    "thin": ChampagneGlassIconThinClassic,
  },
  "duotone": {
    "default": ChampagneGlassIconDefaultDuotone,
    "light": ChampagneGlassIconLightDuotone,
    "regular": ChampagneGlassIconRegularDuotone,
    "thin": ChampagneGlassIconThinDuotone,
  },
  "sharp": {
    "light": ChampagneGlassIconLightSharp,
    "regular": ChampagneGlassIconRegularSharp,
    "solid": ChampagneGlassIconSolidSharp,
    "thin": ChampagneGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChampagneGlassIconLightSharpDuotone,
    "regular": ChampagneGlassIconRegularSharpDuotone,
    "solid": ChampagneGlassIconSolidSharpDuotone,
    "thin": ChampagneGlassIconThinSharpDuotone,
  },
};

export const ChampagneGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
