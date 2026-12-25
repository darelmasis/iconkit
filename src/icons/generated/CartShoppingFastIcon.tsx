import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartShoppingFastIconLight as CartShoppingFastIconLightClassic, CartShoppingFastIconRegular as CartShoppingFastIconRegularClassic, CartShoppingFastIconSolid as CartShoppingFastIconSolidClassic, CartShoppingFastIconThin as CartShoppingFastIconThinClassic } from "../static/classic/c.js";
import { CartShoppingFastIconDefault as CartShoppingFastIconDefaultDuotone, CartShoppingFastIconLight as CartShoppingFastIconLightDuotone, CartShoppingFastIconRegular as CartShoppingFastIconRegularDuotone, CartShoppingFastIconThin as CartShoppingFastIconThinDuotone } from "../static/duotone/c.js";
import { CartShoppingFastIconLight as CartShoppingFastIconLightSharp, CartShoppingFastIconRegular as CartShoppingFastIconRegularSharp, CartShoppingFastIconSolid as CartShoppingFastIconSolidSharp, CartShoppingFastIconThin as CartShoppingFastIconThinSharp } from "../static/sharp/c.js";
import { CartShoppingFastIconLight as CartShoppingFastIconLightSharpDuotone, CartShoppingFastIconRegular as CartShoppingFastIconRegularSharpDuotone, CartShoppingFastIconSolid as CartShoppingFastIconSolidSharpDuotone, CartShoppingFastIconThin as CartShoppingFastIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartShoppingFastIconLightClassic,
    "regular": CartShoppingFastIconRegularClassic,
    "solid": CartShoppingFastIconSolidClassic,
    "thin": CartShoppingFastIconThinClassic,
  },
  "duotone": {
    "default": CartShoppingFastIconDefaultDuotone,
    "light": CartShoppingFastIconLightDuotone,
    "regular": CartShoppingFastIconRegularDuotone,
    "thin": CartShoppingFastIconThinDuotone,
  },
  "sharp": {
    "light": CartShoppingFastIconLightSharp,
    "regular": CartShoppingFastIconRegularSharp,
    "solid": CartShoppingFastIconSolidSharp,
    "thin": CartShoppingFastIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartShoppingFastIconLightSharpDuotone,
    "regular": CartShoppingFastIconRegularSharpDuotone,
    "solid": CartShoppingFastIconSolidSharpDuotone,
    "thin": CartShoppingFastIconThinSharpDuotone,
  },
};

export const CartShoppingFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
