import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareBrazilianRealIconLight as SquareBrazilianRealIconLightClassic, SquareBrazilianRealIconRegular as SquareBrazilianRealIconRegularClassic, SquareBrazilianRealIconSolid as SquareBrazilianRealIconSolidClassic, SquareBrazilianRealIconThin as SquareBrazilianRealIconThinClassic } from "../static/classic/s.js";
import { SquareBrazilianRealIconDefault as SquareBrazilianRealIconDefaultDuotone, SquareBrazilianRealIconLight as SquareBrazilianRealIconLightDuotone, SquareBrazilianRealIconRegular as SquareBrazilianRealIconRegularDuotone, SquareBrazilianRealIconThin as SquareBrazilianRealIconThinDuotone } from "../static/duotone/s.js";
import { SquareBrazilianRealIconLight as SquareBrazilianRealIconLightSharp, SquareBrazilianRealIconRegular as SquareBrazilianRealIconRegularSharp, SquareBrazilianRealIconSolid as SquareBrazilianRealIconSolidSharp, SquareBrazilianRealIconThin as SquareBrazilianRealIconThinSharp } from "../static/sharp/s.js";
import { SquareBrazilianRealIconLight as SquareBrazilianRealIconLightSharpDuotone, SquareBrazilianRealIconRegular as SquareBrazilianRealIconRegularSharpDuotone, SquareBrazilianRealIconSolid as SquareBrazilianRealIconSolidSharpDuotone, SquareBrazilianRealIconThin as SquareBrazilianRealIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareBrazilianRealIconLightClassic,
    "regular": SquareBrazilianRealIconRegularClassic,
    "solid": SquareBrazilianRealIconSolidClassic,
    "thin": SquareBrazilianRealIconThinClassic,
  },
  "duotone": {
    "default": SquareBrazilianRealIconDefaultDuotone,
    "light": SquareBrazilianRealIconLightDuotone,
    "regular": SquareBrazilianRealIconRegularDuotone,
    "thin": SquareBrazilianRealIconThinDuotone,
  },
  "sharp": {
    "light": SquareBrazilianRealIconLightSharp,
    "regular": SquareBrazilianRealIconRegularSharp,
    "solid": SquareBrazilianRealIconSolidSharp,
    "thin": SquareBrazilianRealIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareBrazilianRealIconLightSharpDuotone,
    "regular": SquareBrazilianRealIconRegularSharpDuotone,
    "solid": SquareBrazilianRealIconSolidSharpDuotone,
    "thin": SquareBrazilianRealIconThinSharpDuotone,
  },
};

export const SquareBrazilianRealIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
