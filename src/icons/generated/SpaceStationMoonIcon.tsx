import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpaceStationMoonIconLight as SpaceStationMoonIconLightClassic, SpaceStationMoonIconRegular as SpaceStationMoonIconRegularClassic, SpaceStationMoonIconSolid as SpaceStationMoonIconSolidClassic, SpaceStationMoonIconThin as SpaceStationMoonIconThinClassic } from "../static/classic/s.js";
import { SpaceStationMoonIconDefault as SpaceStationMoonIconDefaultDuotone, SpaceStationMoonIconLight as SpaceStationMoonIconLightDuotone, SpaceStationMoonIconRegular as SpaceStationMoonIconRegularDuotone, SpaceStationMoonIconThin as SpaceStationMoonIconThinDuotone } from "../static/duotone/s.js";
import { SpaceStationMoonIconLight as SpaceStationMoonIconLightSharp, SpaceStationMoonIconRegular as SpaceStationMoonIconRegularSharp, SpaceStationMoonIconSolid as SpaceStationMoonIconSolidSharp, SpaceStationMoonIconThin as SpaceStationMoonIconThinSharp } from "../static/sharp/s.js";
import { SpaceStationMoonIconLight as SpaceStationMoonIconLightSharpDuotone, SpaceStationMoonIconRegular as SpaceStationMoonIconRegularSharpDuotone, SpaceStationMoonIconSolid as SpaceStationMoonIconSolidSharpDuotone, SpaceStationMoonIconThin as SpaceStationMoonIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpaceStationMoonIconLightClassic,
    "regular": SpaceStationMoonIconRegularClassic,
    "solid": SpaceStationMoonIconSolidClassic,
    "thin": SpaceStationMoonIconThinClassic,
  },
  "duotone": {
    "default": SpaceStationMoonIconDefaultDuotone,
    "light": SpaceStationMoonIconLightDuotone,
    "regular": SpaceStationMoonIconRegularDuotone,
    "thin": SpaceStationMoonIconThinDuotone,
  },
  "sharp": {
    "light": SpaceStationMoonIconLightSharp,
    "regular": SpaceStationMoonIconRegularSharp,
    "solid": SpaceStationMoonIconSolidSharp,
    "thin": SpaceStationMoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpaceStationMoonIconLightSharpDuotone,
    "regular": SpaceStationMoonIconRegularSharpDuotone,
    "solid": SpaceStationMoonIconSolidSharpDuotone,
    "thin": SpaceStationMoonIconThinSharpDuotone,
  },
};

export const SpaceStationMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
