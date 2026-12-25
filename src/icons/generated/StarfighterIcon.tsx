import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarfighterIconLight as StarfighterIconLightClassic, StarfighterIconRegular as StarfighterIconRegularClassic, StarfighterIconSolid as StarfighterIconSolidClassic, StarfighterIconThin as StarfighterIconThinClassic } from "../static/classic/s.js";
import { StarfighterIconDefault as StarfighterIconDefaultDuotone, StarfighterIconLight as StarfighterIconLightDuotone, StarfighterIconRegular as StarfighterIconRegularDuotone, StarfighterIconThin as StarfighterIconThinDuotone } from "../static/duotone/s.js";
import { StarfighterIconLight as StarfighterIconLightSharp, StarfighterIconRegular as StarfighterIconRegularSharp, StarfighterIconSolid as StarfighterIconSolidSharp, StarfighterIconThin as StarfighterIconThinSharp } from "../static/sharp/s.js";
import { StarfighterIconLight as StarfighterIconLightSharpDuotone, StarfighterIconRegular as StarfighterIconRegularSharpDuotone, StarfighterIconSolid as StarfighterIconSolidSharpDuotone, StarfighterIconThin as StarfighterIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarfighterIconLightClassic,
    "regular": StarfighterIconRegularClassic,
    "solid": StarfighterIconSolidClassic,
    "thin": StarfighterIconThinClassic,
  },
  "duotone": {
    "default": StarfighterIconDefaultDuotone,
    "light": StarfighterIconLightDuotone,
    "regular": StarfighterIconRegularDuotone,
    "thin": StarfighterIconThinDuotone,
  },
  "sharp": {
    "light": StarfighterIconLightSharp,
    "regular": StarfighterIconRegularSharp,
    "solid": StarfighterIconSolidSharp,
    "thin": StarfighterIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarfighterIconLightSharpDuotone,
    "regular": StarfighterIconRegularSharpDuotone,
    "solid": StarfighterIconSolidSharpDuotone,
    "thin": StarfighterIconThinSharpDuotone,
  },
};

export const StarfighterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
