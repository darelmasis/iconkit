import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpaceStationMoonAltIconLight as SpaceStationMoonAltIconLightClassic, SpaceStationMoonAltIconRegular as SpaceStationMoonAltIconRegularClassic, SpaceStationMoonAltIconSolid as SpaceStationMoonAltIconSolidClassic, SpaceStationMoonAltIconThin as SpaceStationMoonAltIconThinClassic } from "../static/classic/s.js";
import { SpaceStationMoonAltIconDefault as SpaceStationMoonAltIconDefaultDuotone, SpaceStationMoonAltIconLight as SpaceStationMoonAltIconLightDuotone, SpaceStationMoonAltIconRegular as SpaceStationMoonAltIconRegularDuotone, SpaceStationMoonAltIconThin as SpaceStationMoonAltIconThinDuotone } from "../static/duotone/s.js";
import { SpaceStationMoonAltIconLight as SpaceStationMoonAltIconLightSharp, SpaceStationMoonAltIconRegular as SpaceStationMoonAltIconRegularSharp, SpaceStationMoonAltIconSolid as SpaceStationMoonAltIconSolidSharp, SpaceStationMoonAltIconThin as SpaceStationMoonAltIconThinSharp } from "../static/sharp/s.js";
import { SpaceStationMoonAltIconLight as SpaceStationMoonAltIconLightSharpDuotone, SpaceStationMoonAltIconRegular as SpaceStationMoonAltIconRegularSharpDuotone, SpaceStationMoonAltIconSolid as SpaceStationMoonAltIconSolidSharpDuotone, SpaceStationMoonAltIconThin as SpaceStationMoonAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpaceStationMoonAltIconLightClassic,
    "regular": SpaceStationMoonAltIconRegularClassic,
    "solid": SpaceStationMoonAltIconSolidClassic,
    "thin": SpaceStationMoonAltIconThinClassic,
  },
  "duotone": {
    "default": SpaceStationMoonAltIconDefaultDuotone,
    "light": SpaceStationMoonAltIconLightDuotone,
    "regular": SpaceStationMoonAltIconRegularDuotone,
    "thin": SpaceStationMoonAltIconThinDuotone,
  },
  "sharp": {
    "light": SpaceStationMoonAltIconLightSharp,
    "regular": SpaceStationMoonAltIconRegularSharp,
    "solid": SpaceStationMoonAltIconSolidSharp,
    "thin": SpaceStationMoonAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpaceStationMoonAltIconLightSharpDuotone,
    "regular": SpaceStationMoonAltIconRegularSharpDuotone,
    "solid": SpaceStationMoonAltIconSolidSharpDuotone,
    "thin": SpaceStationMoonAltIconThinSharpDuotone,
  },
};

export const SpaceStationMoonAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
