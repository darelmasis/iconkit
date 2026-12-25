import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrazilianRealSignIconLight as BrazilianRealSignIconLightClassic, BrazilianRealSignIconRegular as BrazilianRealSignIconRegularClassic, BrazilianRealSignIconSolid as BrazilianRealSignIconSolidClassic, BrazilianRealSignIconThin as BrazilianRealSignIconThinClassic } from "../static/classic/b.js";
import { BrazilianRealSignIconDefault as BrazilianRealSignIconDefaultDuotone, BrazilianRealSignIconLight as BrazilianRealSignIconLightDuotone, BrazilianRealSignIconRegular as BrazilianRealSignIconRegularDuotone, BrazilianRealSignIconThin as BrazilianRealSignIconThinDuotone } from "../static/duotone/b.js";
import { BrazilianRealSignIconLight as BrazilianRealSignIconLightSharp, BrazilianRealSignIconRegular as BrazilianRealSignIconRegularSharp, BrazilianRealSignIconSolid as BrazilianRealSignIconSolidSharp, BrazilianRealSignIconThin as BrazilianRealSignIconThinSharp } from "../static/sharp/b.js";
import { BrazilianRealSignIconLight as BrazilianRealSignIconLightSharpDuotone, BrazilianRealSignIconRegular as BrazilianRealSignIconRegularSharpDuotone, BrazilianRealSignIconSolid as BrazilianRealSignIconSolidSharpDuotone, BrazilianRealSignIconThin as BrazilianRealSignIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrazilianRealSignIconLightClassic,
    "regular": BrazilianRealSignIconRegularClassic,
    "solid": BrazilianRealSignIconSolidClassic,
    "thin": BrazilianRealSignIconThinClassic,
  },
  "duotone": {
    "default": BrazilianRealSignIconDefaultDuotone,
    "light": BrazilianRealSignIconLightDuotone,
    "regular": BrazilianRealSignIconRegularDuotone,
    "thin": BrazilianRealSignIconThinDuotone,
  },
  "sharp": {
    "light": BrazilianRealSignIconLightSharp,
    "regular": BrazilianRealSignIconRegularSharp,
    "solid": BrazilianRealSignIconSolidSharp,
    "thin": BrazilianRealSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrazilianRealSignIconLightSharpDuotone,
    "regular": BrazilianRealSignIconRegularSharpDuotone,
    "solid": BrazilianRealSignIconSolidSharpDuotone,
    "thin": BrazilianRealSignIconThinSharpDuotone,
  },
};

export const BrazilianRealSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
