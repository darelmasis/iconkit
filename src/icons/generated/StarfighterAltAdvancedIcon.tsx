import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarfighterAltAdvancedIconLight as StarfighterAltAdvancedIconLightClassic, StarfighterAltAdvancedIconRegular as StarfighterAltAdvancedIconRegularClassic, StarfighterAltAdvancedIconSolid as StarfighterAltAdvancedIconSolidClassic, StarfighterAltAdvancedIconThin as StarfighterAltAdvancedIconThinClassic } from "../static/classic/s.js";
import { StarfighterAltAdvancedIconDefault as StarfighterAltAdvancedIconDefaultDuotone, StarfighterAltAdvancedIconLight as StarfighterAltAdvancedIconLightDuotone, StarfighterAltAdvancedIconRegular as StarfighterAltAdvancedIconRegularDuotone, StarfighterAltAdvancedIconThin as StarfighterAltAdvancedIconThinDuotone } from "../static/duotone/s.js";
import { StarfighterAltAdvancedIconLight as StarfighterAltAdvancedIconLightSharp, StarfighterAltAdvancedIconRegular as StarfighterAltAdvancedIconRegularSharp, StarfighterAltAdvancedIconSolid as StarfighterAltAdvancedIconSolidSharp, StarfighterAltAdvancedIconThin as StarfighterAltAdvancedIconThinSharp } from "../static/sharp/s.js";
import { StarfighterAltAdvancedIconLight as StarfighterAltAdvancedIconLightSharpDuotone, StarfighterAltAdvancedIconRegular as StarfighterAltAdvancedIconRegularSharpDuotone, StarfighterAltAdvancedIconSolid as StarfighterAltAdvancedIconSolidSharpDuotone, StarfighterAltAdvancedIconThin as StarfighterAltAdvancedIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarfighterAltAdvancedIconLightClassic,
    "regular": StarfighterAltAdvancedIconRegularClassic,
    "solid": StarfighterAltAdvancedIconSolidClassic,
    "thin": StarfighterAltAdvancedIconThinClassic,
  },
  "duotone": {
    "default": StarfighterAltAdvancedIconDefaultDuotone,
    "light": StarfighterAltAdvancedIconLightDuotone,
    "regular": StarfighterAltAdvancedIconRegularDuotone,
    "thin": StarfighterAltAdvancedIconThinDuotone,
  },
  "sharp": {
    "light": StarfighterAltAdvancedIconLightSharp,
    "regular": StarfighterAltAdvancedIconRegularSharp,
    "solid": StarfighterAltAdvancedIconSolidSharp,
    "thin": StarfighterAltAdvancedIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarfighterAltAdvancedIconLightSharpDuotone,
    "regular": StarfighterAltAdvancedIconRegularSharpDuotone,
    "solid": StarfighterAltAdvancedIconSolidSharpDuotone,
    "thin": StarfighterAltAdvancedIconThinSharpDuotone,
  },
};

export const StarfighterAltAdvancedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
