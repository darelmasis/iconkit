import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarshipIconLight as StarshipIconLightClassic, StarshipIconRegular as StarshipIconRegularClassic, StarshipIconSolid as StarshipIconSolidClassic, StarshipIconThin as StarshipIconThinClassic } from "../static/classic/s.js";
import { StarshipIconDefault as StarshipIconDefaultDuotone, StarshipIconLight as StarshipIconLightDuotone, StarshipIconRegular as StarshipIconRegularDuotone, StarshipIconThin as StarshipIconThinDuotone } from "../static/duotone/s.js";
import { StarshipIconLight as StarshipIconLightSharp, StarshipIconRegular as StarshipIconRegularSharp, StarshipIconSolid as StarshipIconSolidSharp, StarshipIconThin as StarshipIconThinSharp } from "../static/sharp/s.js";
import { StarshipIconLight as StarshipIconLightSharpDuotone, StarshipIconRegular as StarshipIconRegularSharpDuotone, StarshipIconSolid as StarshipIconSolidSharpDuotone, StarshipIconThin as StarshipIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarshipIconLightClassic,
    "regular": StarshipIconRegularClassic,
    "solid": StarshipIconSolidClassic,
    "thin": StarshipIconThinClassic,
  },
  "duotone": {
    "default": StarshipIconDefaultDuotone,
    "light": StarshipIconLightDuotone,
    "regular": StarshipIconRegularDuotone,
    "thin": StarshipIconThinDuotone,
  },
  "sharp": {
    "light": StarshipIconLightSharp,
    "regular": StarshipIconRegularSharp,
    "solid": StarshipIconSolidSharp,
    "thin": StarshipIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarshipIconLightSharpDuotone,
    "regular": StarshipIconRegularSharpDuotone,
    "solid": StarshipIconSolidSharpDuotone,
    "thin": StarshipIconThinSharpDuotone,
  },
};

export const StarshipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
