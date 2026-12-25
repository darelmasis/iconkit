import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CocktailIconLight as CocktailIconLightClassic, CocktailIconRegular as CocktailIconRegularClassic, CocktailIconSolid as CocktailIconSolidClassic, CocktailIconThin as CocktailIconThinClassic } from "../static/classic/c.js";
import { CocktailIconDefault as CocktailIconDefaultDuotone, CocktailIconLight as CocktailIconLightDuotone, CocktailIconRegular as CocktailIconRegularDuotone, CocktailIconThin as CocktailIconThinDuotone } from "../static/duotone/c.js";
import { CocktailIconLight as CocktailIconLightSharp, CocktailIconRegular as CocktailIconRegularSharp, CocktailIconSolid as CocktailIconSolidSharp, CocktailIconThin as CocktailIconThinSharp } from "../static/sharp/c.js";
import { CocktailIconLight as CocktailIconLightSharpDuotone, CocktailIconRegular as CocktailIconRegularSharpDuotone, CocktailIconSolid as CocktailIconSolidSharpDuotone, CocktailIconThin as CocktailIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CocktailIconLightClassic,
    "regular": CocktailIconRegularClassic,
    "solid": CocktailIconSolidClassic,
    "thin": CocktailIconThinClassic,
  },
  "duotone": {
    "default": CocktailIconDefaultDuotone,
    "light": CocktailIconLightDuotone,
    "regular": CocktailIconRegularDuotone,
    "thin": CocktailIconThinDuotone,
  },
  "sharp": {
    "light": CocktailIconLightSharp,
    "regular": CocktailIconRegularSharp,
    "solid": CocktailIconSolidSharp,
    "thin": CocktailIconThinSharp,
  },
  "sharp-duotone": {
    "light": CocktailIconLightSharpDuotone,
    "regular": CocktailIconRegularSharpDuotone,
    "solid": CocktailIconSolidSharpDuotone,
    "thin": CocktailIconThinSharpDuotone,
  },
};

export const CocktailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
