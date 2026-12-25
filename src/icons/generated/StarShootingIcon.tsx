import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarShootingIconLight as StarShootingIconLightClassic, StarShootingIconRegular as StarShootingIconRegularClassic, StarShootingIconSolid as StarShootingIconSolidClassic, StarShootingIconThin as StarShootingIconThinClassic } from "../static/classic/s.js";
import { StarShootingIconDefault as StarShootingIconDefaultDuotone, StarShootingIconLight as StarShootingIconLightDuotone, StarShootingIconRegular as StarShootingIconRegularDuotone, StarShootingIconThin as StarShootingIconThinDuotone } from "../static/duotone/s.js";
import { StarShootingIconLight as StarShootingIconLightSharp, StarShootingIconRegular as StarShootingIconRegularSharp, StarShootingIconSolid as StarShootingIconSolidSharp, StarShootingIconThin as StarShootingIconThinSharp } from "../static/sharp/s.js";
import { StarShootingIconLight as StarShootingIconLightSharpDuotone, StarShootingIconRegular as StarShootingIconRegularSharpDuotone, StarShootingIconSolid as StarShootingIconSolidSharpDuotone, StarShootingIconThin as StarShootingIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarShootingIconLightClassic,
    "regular": StarShootingIconRegularClassic,
    "solid": StarShootingIconSolidClassic,
    "thin": StarShootingIconThinClassic,
  },
  "duotone": {
    "default": StarShootingIconDefaultDuotone,
    "light": StarShootingIconLightDuotone,
    "regular": StarShootingIconRegularDuotone,
    "thin": StarShootingIconThinDuotone,
  },
  "sharp": {
    "light": StarShootingIconLightSharp,
    "regular": StarShootingIconRegularSharp,
    "solid": StarShootingIconSolidSharp,
    "thin": StarShootingIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarShootingIconLightSharpDuotone,
    "regular": StarShootingIconRegularSharpDuotone,
    "solid": StarShootingIconSolidSharpDuotone,
    "thin": StarShootingIconThinSharpDuotone,
  },
};

export const StarShootingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
