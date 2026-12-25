import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarfighterAltIconLight as StarfighterAltIconLightClassic, StarfighterAltIconRegular as StarfighterAltIconRegularClassic, StarfighterAltIconSolid as StarfighterAltIconSolidClassic, StarfighterAltIconThin as StarfighterAltIconThinClassic } from "../static/classic/s.js";
import { StarfighterAltIconDefault as StarfighterAltIconDefaultDuotone, StarfighterAltIconLight as StarfighterAltIconLightDuotone, StarfighterAltIconRegular as StarfighterAltIconRegularDuotone, StarfighterAltIconThin as StarfighterAltIconThinDuotone } from "../static/duotone/s.js";
import { StarfighterAltIconLight as StarfighterAltIconLightSharp, StarfighterAltIconRegular as StarfighterAltIconRegularSharp, StarfighterAltIconSolid as StarfighterAltIconSolidSharp, StarfighterAltIconThin as StarfighterAltIconThinSharp } from "../static/sharp/s.js";
import { StarfighterAltIconLight as StarfighterAltIconLightSharpDuotone, StarfighterAltIconRegular as StarfighterAltIconRegularSharpDuotone, StarfighterAltIconSolid as StarfighterAltIconSolidSharpDuotone, StarfighterAltIconThin as StarfighterAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarfighterAltIconLightClassic,
    "regular": StarfighterAltIconRegularClassic,
    "solid": StarfighterAltIconSolidClassic,
    "thin": StarfighterAltIconThinClassic,
  },
  "duotone": {
    "default": StarfighterAltIconDefaultDuotone,
    "light": StarfighterAltIconLightDuotone,
    "regular": StarfighterAltIconRegularDuotone,
    "thin": StarfighterAltIconThinDuotone,
  },
  "sharp": {
    "light": StarfighterAltIconLightSharp,
    "regular": StarfighterAltIconRegularSharp,
    "solid": StarfighterAltIconSolidSharp,
    "thin": StarfighterAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarfighterAltIconLightSharpDuotone,
    "regular": StarfighterAltIconRegularSharpDuotone,
    "solid": StarfighterAltIconSolidSharpDuotone,
    "thin": StarfighterAltIconThinSharpDuotone,
  },
};

export const StarfighterAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
