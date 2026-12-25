import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarChristmasIconLight as StarChristmasIconLightClassic, StarChristmasIconRegular as StarChristmasIconRegularClassic, StarChristmasIconSolid as StarChristmasIconSolidClassic, StarChristmasIconThin as StarChristmasIconThinClassic } from "../static/classic/s.js";
import { StarChristmasIconDefault as StarChristmasIconDefaultDuotone, StarChristmasIconLight as StarChristmasIconLightDuotone, StarChristmasIconRegular as StarChristmasIconRegularDuotone, StarChristmasIconThin as StarChristmasIconThinDuotone } from "../static/duotone/s.js";
import { StarChristmasIconLight as StarChristmasIconLightSharp, StarChristmasIconRegular as StarChristmasIconRegularSharp, StarChristmasIconSolid as StarChristmasIconSolidSharp, StarChristmasIconThin as StarChristmasIconThinSharp } from "../static/sharp/s.js";
import { StarChristmasIconLight as StarChristmasIconLightSharpDuotone, StarChristmasIconRegular as StarChristmasIconRegularSharpDuotone, StarChristmasIconSolid as StarChristmasIconSolidSharpDuotone, StarChristmasIconThin as StarChristmasIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarChristmasIconLightClassic,
    "regular": StarChristmasIconRegularClassic,
    "solid": StarChristmasIconSolidClassic,
    "thin": StarChristmasIconThinClassic,
  },
  "duotone": {
    "default": StarChristmasIconDefaultDuotone,
    "light": StarChristmasIconLightDuotone,
    "regular": StarChristmasIconRegularDuotone,
    "thin": StarChristmasIconThinDuotone,
  },
  "sharp": {
    "light": StarChristmasIconLightSharp,
    "regular": StarChristmasIconRegularSharp,
    "solid": StarChristmasIconSolidSharp,
    "thin": StarChristmasIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarChristmasIconLightSharpDuotone,
    "regular": StarChristmasIconRegularSharpDuotone,
    "solid": StarChristmasIconSolidSharpDuotone,
    "thin": StarChristmasIconThinSharpDuotone,
  },
};

export const StarChristmasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
