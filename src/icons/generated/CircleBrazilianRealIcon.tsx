import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleBrazilianRealIconLight as CircleBrazilianRealIconLightClassic, CircleBrazilianRealIconRegular as CircleBrazilianRealIconRegularClassic, CircleBrazilianRealIconSolid as CircleBrazilianRealIconSolidClassic, CircleBrazilianRealIconThin as CircleBrazilianRealIconThinClassic } from "../static/classic/c.js";
import { CircleBrazilianRealIconDefault as CircleBrazilianRealIconDefaultDuotone, CircleBrazilianRealIconLight as CircleBrazilianRealIconLightDuotone, CircleBrazilianRealIconRegular as CircleBrazilianRealIconRegularDuotone, CircleBrazilianRealIconThin as CircleBrazilianRealIconThinDuotone } from "../static/duotone/c.js";
import { CircleBrazilianRealIconLight as CircleBrazilianRealIconLightSharp, CircleBrazilianRealIconRegular as CircleBrazilianRealIconRegularSharp, CircleBrazilianRealIconSolid as CircleBrazilianRealIconSolidSharp, CircleBrazilianRealIconThin as CircleBrazilianRealIconThinSharp } from "../static/sharp/c.js";
import { CircleBrazilianRealIconLight as CircleBrazilianRealIconLightSharpDuotone, CircleBrazilianRealIconRegular as CircleBrazilianRealIconRegularSharpDuotone, CircleBrazilianRealIconSolid as CircleBrazilianRealIconSolidSharpDuotone, CircleBrazilianRealIconThin as CircleBrazilianRealIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleBrazilianRealIconLightClassic,
    "regular": CircleBrazilianRealIconRegularClassic,
    "solid": CircleBrazilianRealIconSolidClassic,
    "thin": CircleBrazilianRealIconThinClassic,
  },
  "duotone": {
    "default": CircleBrazilianRealIconDefaultDuotone,
    "light": CircleBrazilianRealIconLightDuotone,
    "regular": CircleBrazilianRealIconRegularDuotone,
    "thin": CircleBrazilianRealIconThinDuotone,
  },
  "sharp": {
    "light": CircleBrazilianRealIconLightSharp,
    "regular": CircleBrazilianRealIconRegularSharp,
    "solid": CircleBrazilianRealIconSolidSharp,
    "thin": CircleBrazilianRealIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleBrazilianRealIconLightSharpDuotone,
    "regular": CircleBrazilianRealIconRegularSharpDuotone,
    "solid": CircleBrazilianRealIconSolidSharpDuotone,
    "thin": CircleBrazilianRealIconThinSharpDuotone,
  },
};

export const CircleBrazilianRealIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
