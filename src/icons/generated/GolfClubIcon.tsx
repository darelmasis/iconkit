import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GolfClubIconLight as GolfClubIconLightClassic, GolfClubIconRegular as GolfClubIconRegularClassic, GolfClubIconSolid as GolfClubIconSolidClassic, GolfClubIconThin as GolfClubIconThinClassic } from "../static/classic/g.js";
import { GolfClubIconDefault as GolfClubIconDefaultDuotone, GolfClubIconLight as GolfClubIconLightDuotone, GolfClubIconRegular as GolfClubIconRegularDuotone, GolfClubIconThin as GolfClubIconThinDuotone } from "../static/duotone/g.js";
import { GolfClubIconLight as GolfClubIconLightSharp, GolfClubIconRegular as GolfClubIconRegularSharp, GolfClubIconSolid as GolfClubIconSolidSharp, GolfClubIconThin as GolfClubIconThinSharp } from "../static/sharp/g.js";
import { GolfClubIconLight as GolfClubIconLightSharpDuotone, GolfClubIconRegular as GolfClubIconRegularSharpDuotone, GolfClubIconSolid as GolfClubIconSolidSharpDuotone, GolfClubIconThin as GolfClubIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GolfClubIconLightClassic,
    "regular": GolfClubIconRegularClassic,
    "solid": GolfClubIconSolidClassic,
    "thin": GolfClubIconThinClassic,
  },
  "duotone": {
    "default": GolfClubIconDefaultDuotone,
    "light": GolfClubIconLightDuotone,
    "regular": GolfClubIconRegularDuotone,
    "thin": GolfClubIconThinDuotone,
  },
  "sharp": {
    "light": GolfClubIconLightSharp,
    "regular": GolfClubIconRegularSharp,
    "solid": GolfClubIconSolidSharp,
    "thin": GolfClubIconThinSharp,
  },
  "sharp-duotone": {
    "light": GolfClubIconLightSharpDuotone,
    "regular": GolfClubIconRegularSharpDuotone,
    "solid": GolfClubIconSolidSharpDuotone,
    "thin": GolfClubIconThinSharpDuotone,
  },
};

export const GolfClubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
