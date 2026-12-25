import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BurgerFriesIconLight as BurgerFriesIconLightClassic, BurgerFriesIconRegular as BurgerFriesIconRegularClassic, BurgerFriesIconSolid as BurgerFriesIconSolidClassic, BurgerFriesIconThin as BurgerFriesIconThinClassic } from "../static/classic/b.js";
import { BurgerFriesIconDefault as BurgerFriesIconDefaultDuotone, BurgerFriesIconLight as BurgerFriesIconLightDuotone, BurgerFriesIconRegular as BurgerFriesIconRegularDuotone, BurgerFriesIconThin as BurgerFriesIconThinDuotone } from "../static/duotone/b.js";
import { BurgerFriesIconLight as BurgerFriesIconLightSharp, BurgerFriesIconRegular as BurgerFriesIconRegularSharp, BurgerFriesIconSolid as BurgerFriesIconSolidSharp, BurgerFriesIconThin as BurgerFriesIconThinSharp } from "../static/sharp/b.js";
import { BurgerFriesIconLight as BurgerFriesIconLightSharpDuotone, BurgerFriesIconRegular as BurgerFriesIconRegularSharpDuotone, BurgerFriesIconSolid as BurgerFriesIconSolidSharpDuotone, BurgerFriesIconThin as BurgerFriesIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BurgerFriesIconLightClassic,
    "regular": BurgerFriesIconRegularClassic,
    "solid": BurgerFriesIconSolidClassic,
    "thin": BurgerFriesIconThinClassic,
  },
  "duotone": {
    "default": BurgerFriesIconDefaultDuotone,
    "light": BurgerFriesIconLightDuotone,
    "regular": BurgerFriesIconRegularDuotone,
    "thin": BurgerFriesIconThinDuotone,
  },
  "sharp": {
    "light": BurgerFriesIconLightSharp,
    "regular": BurgerFriesIconRegularSharp,
    "solid": BurgerFriesIconSolidSharp,
    "thin": BurgerFriesIconThinSharp,
  },
  "sharp-duotone": {
    "light": BurgerFriesIconLightSharpDuotone,
    "regular": BurgerFriesIconRegularSharpDuotone,
    "solid": BurgerFriesIconSolidSharpDuotone,
    "thin": BurgerFriesIconThinSharpDuotone,
  },
};

export const BurgerFriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
