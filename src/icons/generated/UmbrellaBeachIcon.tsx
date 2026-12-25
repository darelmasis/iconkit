import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UmbrellaBeachIconLight as UmbrellaBeachIconLightClassic, UmbrellaBeachIconRegular as UmbrellaBeachIconRegularClassic, UmbrellaBeachIconSolid as UmbrellaBeachIconSolidClassic, UmbrellaBeachIconThin as UmbrellaBeachIconThinClassic } from "../static/classic/u.js";
import { UmbrellaBeachIconDefault as UmbrellaBeachIconDefaultDuotone, UmbrellaBeachIconLight as UmbrellaBeachIconLightDuotone, UmbrellaBeachIconRegular as UmbrellaBeachIconRegularDuotone, UmbrellaBeachIconThin as UmbrellaBeachIconThinDuotone } from "../static/duotone/u.js";
import { UmbrellaBeachIconLight as UmbrellaBeachIconLightSharp, UmbrellaBeachIconRegular as UmbrellaBeachIconRegularSharp, UmbrellaBeachIconSolid as UmbrellaBeachIconSolidSharp, UmbrellaBeachIconThin as UmbrellaBeachIconThinSharp } from "../static/sharp/u.js";
import { UmbrellaBeachIconLight as UmbrellaBeachIconLightSharpDuotone, UmbrellaBeachIconRegular as UmbrellaBeachIconRegularSharpDuotone, UmbrellaBeachIconSolid as UmbrellaBeachIconSolidSharpDuotone, UmbrellaBeachIconThin as UmbrellaBeachIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UmbrellaBeachIconLightClassic,
    "regular": UmbrellaBeachIconRegularClassic,
    "solid": UmbrellaBeachIconSolidClassic,
    "thin": UmbrellaBeachIconThinClassic,
  },
  "duotone": {
    "default": UmbrellaBeachIconDefaultDuotone,
    "light": UmbrellaBeachIconLightDuotone,
    "regular": UmbrellaBeachIconRegularDuotone,
    "thin": UmbrellaBeachIconThinDuotone,
  },
  "sharp": {
    "light": UmbrellaBeachIconLightSharp,
    "regular": UmbrellaBeachIconRegularSharp,
    "solid": UmbrellaBeachIconSolidSharp,
    "thin": UmbrellaBeachIconThinSharp,
  },
  "sharp-duotone": {
    "light": UmbrellaBeachIconLightSharpDuotone,
    "regular": UmbrellaBeachIconRegularSharpDuotone,
    "solid": UmbrellaBeachIconSolidSharpDuotone,
    "thin": UmbrellaBeachIconThinSharpDuotone,
  },
};

export const UmbrellaBeachIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
