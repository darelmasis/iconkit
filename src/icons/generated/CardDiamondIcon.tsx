import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CardDiamondIconLight as CardDiamondIconLightClassic, CardDiamondIconRegular as CardDiamondIconRegularClassic, CardDiamondIconSolid as CardDiamondIconSolidClassic, CardDiamondIconThin as CardDiamondIconThinClassic } from "../static/classic/c.js";
import { CardDiamondIconDefault as CardDiamondIconDefaultDuotone, CardDiamondIconLight as CardDiamondIconLightDuotone, CardDiamondIconRegular as CardDiamondIconRegularDuotone, CardDiamondIconThin as CardDiamondIconThinDuotone } from "../static/duotone/c.js";
import { CardDiamondIconLight as CardDiamondIconLightSharp, CardDiamondIconRegular as CardDiamondIconRegularSharp, CardDiamondIconSolid as CardDiamondIconSolidSharp, CardDiamondIconThin as CardDiamondIconThinSharp } from "../static/sharp/c.js";
import { CardDiamondIconLight as CardDiamondIconLightSharpDuotone, CardDiamondIconRegular as CardDiamondIconRegularSharpDuotone, CardDiamondIconSolid as CardDiamondIconSolidSharpDuotone, CardDiamondIconThin as CardDiamondIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CardDiamondIconLightClassic,
    "regular": CardDiamondIconRegularClassic,
    "solid": CardDiamondIconSolidClassic,
    "thin": CardDiamondIconThinClassic,
  },
  "duotone": {
    "default": CardDiamondIconDefaultDuotone,
    "light": CardDiamondIconLightDuotone,
    "regular": CardDiamondIconRegularDuotone,
    "thin": CardDiamondIconThinDuotone,
  },
  "sharp": {
    "light": CardDiamondIconLightSharp,
    "regular": CardDiamondIconRegularSharp,
    "solid": CardDiamondIconSolidSharp,
    "thin": CardDiamondIconThinSharp,
  },
  "sharp-duotone": {
    "light": CardDiamondIconLightSharpDuotone,
    "regular": CardDiamondIconRegularSharpDuotone,
    "solid": CardDiamondIconSolidSharpDuotone,
    "thin": CardDiamondIconThinSharpDuotone,
  },
};

export const CardDiamondIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
