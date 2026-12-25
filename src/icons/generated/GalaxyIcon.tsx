import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GalaxyIconLight as GalaxyIconLightClassic, GalaxyIconRegular as GalaxyIconRegularClassic, GalaxyIconSolid as GalaxyIconSolidClassic, GalaxyIconThin as GalaxyIconThinClassic } from "../static/classic/g.js";
import { GalaxyIconDefault as GalaxyIconDefaultDuotone, GalaxyIconLight as GalaxyIconLightDuotone, GalaxyIconRegular as GalaxyIconRegularDuotone, GalaxyIconThin as GalaxyIconThinDuotone } from "../static/duotone/g.js";
import { GalaxyIconLight as GalaxyIconLightSharp, GalaxyIconRegular as GalaxyIconRegularSharp, GalaxyIconSolid as GalaxyIconSolidSharp, GalaxyIconThin as GalaxyIconThinSharp } from "../static/sharp/g.js";
import { GalaxyIconLight as GalaxyIconLightSharpDuotone, GalaxyIconRegular as GalaxyIconRegularSharpDuotone, GalaxyIconSolid as GalaxyIconSolidSharpDuotone, GalaxyIconThin as GalaxyIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GalaxyIconLightClassic,
    "regular": GalaxyIconRegularClassic,
    "solid": GalaxyIconSolidClassic,
    "thin": GalaxyIconThinClassic,
  },
  "duotone": {
    "default": GalaxyIconDefaultDuotone,
    "light": GalaxyIconLightDuotone,
    "regular": GalaxyIconRegularDuotone,
    "thin": GalaxyIconThinDuotone,
  },
  "sharp": {
    "light": GalaxyIconLightSharp,
    "regular": GalaxyIconRegularSharp,
    "solid": GalaxyIconSolidSharp,
    "thin": GalaxyIconThinSharp,
  },
  "sharp-duotone": {
    "light": GalaxyIconLightSharpDuotone,
    "regular": GalaxyIconRegularSharpDuotone,
    "solid": GalaxyIconSolidSharpDuotone,
    "thin": GalaxyIconThinSharpDuotone,
  },
};

export const GalaxyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
