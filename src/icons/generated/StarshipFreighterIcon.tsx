import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarshipFreighterIconLight as StarshipFreighterIconLightClassic, StarshipFreighterIconRegular as StarshipFreighterIconRegularClassic, StarshipFreighterIconSolid as StarshipFreighterIconSolidClassic, StarshipFreighterIconThin as StarshipFreighterIconThinClassic } from "../static/classic/s.js";
import { StarshipFreighterIconDefault as StarshipFreighterIconDefaultDuotone, StarshipFreighterIconLight as StarshipFreighterIconLightDuotone, StarshipFreighterIconRegular as StarshipFreighterIconRegularDuotone, StarshipFreighterIconThin as StarshipFreighterIconThinDuotone } from "../static/duotone/s.js";
import { StarshipFreighterIconLight as StarshipFreighterIconLightSharp, StarshipFreighterIconRegular as StarshipFreighterIconRegularSharp, StarshipFreighterIconSolid as StarshipFreighterIconSolidSharp, StarshipFreighterIconThin as StarshipFreighterIconThinSharp } from "../static/sharp/s.js";
import { StarshipFreighterIconLight as StarshipFreighterIconLightSharpDuotone, StarshipFreighterIconRegular as StarshipFreighterIconRegularSharpDuotone, StarshipFreighterIconSolid as StarshipFreighterIconSolidSharpDuotone, StarshipFreighterIconThin as StarshipFreighterIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarshipFreighterIconLightClassic,
    "regular": StarshipFreighterIconRegularClassic,
    "solid": StarshipFreighterIconSolidClassic,
    "thin": StarshipFreighterIconThinClassic,
  },
  "duotone": {
    "default": StarshipFreighterIconDefaultDuotone,
    "light": StarshipFreighterIconLightDuotone,
    "regular": StarshipFreighterIconRegularDuotone,
    "thin": StarshipFreighterIconThinDuotone,
  },
  "sharp": {
    "light": StarshipFreighterIconLightSharp,
    "regular": StarshipFreighterIconRegularSharp,
    "solid": StarshipFreighterIconSolidSharp,
    "thin": StarshipFreighterIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarshipFreighterIconLightSharpDuotone,
    "regular": StarshipFreighterIconRegularSharpDuotone,
    "solid": StarshipFreighterIconSolidSharpDuotone,
    "thin": StarshipFreighterIconThinSharpDuotone,
  },
};

export const StarshipFreighterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
