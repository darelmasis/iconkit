import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CardSpadeIconLight as CardSpadeIconLightClassic, CardSpadeIconRegular as CardSpadeIconRegularClassic, CardSpadeIconSolid as CardSpadeIconSolidClassic, CardSpadeIconThin as CardSpadeIconThinClassic } from "../static/classic/c.js";
import { CardSpadeIconDefault as CardSpadeIconDefaultDuotone, CardSpadeIconLight as CardSpadeIconLightDuotone, CardSpadeIconRegular as CardSpadeIconRegularDuotone, CardSpadeIconThin as CardSpadeIconThinDuotone } from "../static/duotone/c.js";
import { CardSpadeIconLight as CardSpadeIconLightSharp, CardSpadeIconRegular as CardSpadeIconRegularSharp, CardSpadeIconSolid as CardSpadeIconSolidSharp, CardSpadeIconThin as CardSpadeIconThinSharp } from "../static/sharp/c.js";
import { CardSpadeIconLight as CardSpadeIconLightSharpDuotone, CardSpadeIconRegular as CardSpadeIconRegularSharpDuotone, CardSpadeIconSolid as CardSpadeIconSolidSharpDuotone, CardSpadeIconThin as CardSpadeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CardSpadeIconLightClassic,
    "regular": CardSpadeIconRegularClassic,
    "solid": CardSpadeIconSolidClassic,
    "thin": CardSpadeIconThinClassic,
  },
  "duotone": {
    "default": CardSpadeIconDefaultDuotone,
    "light": CardSpadeIconLightDuotone,
    "regular": CardSpadeIconRegularDuotone,
    "thin": CardSpadeIconThinDuotone,
  },
  "sharp": {
    "light": CardSpadeIconLightSharp,
    "regular": CardSpadeIconRegularSharp,
    "solid": CardSpadeIconSolidSharp,
    "thin": CardSpadeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CardSpadeIconLightSharpDuotone,
    "regular": CardSpadeIconRegularSharpDuotone,
    "solid": CardSpadeIconSolidSharpDuotone,
    "thin": CardSpadeIconThinSharpDuotone,
  },
};

export const CardSpadeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
