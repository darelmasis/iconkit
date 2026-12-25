import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BasketShoppingMinusIconLight as BasketShoppingMinusIconLightClassic, BasketShoppingMinusIconRegular as BasketShoppingMinusIconRegularClassic, BasketShoppingMinusIconSolid as BasketShoppingMinusIconSolidClassic, BasketShoppingMinusIconThin as BasketShoppingMinusIconThinClassic } from "../static/classic/b.js";
import { BasketShoppingMinusIconDefault as BasketShoppingMinusIconDefaultDuotone, BasketShoppingMinusIconLight as BasketShoppingMinusIconLightDuotone, BasketShoppingMinusIconRegular as BasketShoppingMinusIconRegularDuotone, BasketShoppingMinusIconThin as BasketShoppingMinusIconThinDuotone } from "../static/duotone/b.js";
import { BasketShoppingMinusIconLight as BasketShoppingMinusIconLightSharp, BasketShoppingMinusIconRegular as BasketShoppingMinusIconRegularSharp, BasketShoppingMinusIconSolid as BasketShoppingMinusIconSolidSharp, BasketShoppingMinusIconThin as BasketShoppingMinusIconThinSharp } from "../static/sharp/b.js";
import { BasketShoppingMinusIconLight as BasketShoppingMinusIconLightSharpDuotone, BasketShoppingMinusIconRegular as BasketShoppingMinusIconRegularSharpDuotone, BasketShoppingMinusIconSolid as BasketShoppingMinusIconSolidSharpDuotone, BasketShoppingMinusIconThin as BasketShoppingMinusIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BasketShoppingMinusIconLightClassic,
    "regular": BasketShoppingMinusIconRegularClassic,
    "solid": BasketShoppingMinusIconSolidClassic,
    "thin": BasketShoppingMinusIconThinClassic,
  },
  "duotone": {
    "default": BasketShoppingMinusIconDefaultDuotone,
    "light": BasketShoppingMinusIconLightDuotone,
    "regular": BasketShoppingMinusIconRegularDuotone,
    "thin": BasketShoppingMinusIconThinDuotone,
  },
  "sharp": {
    "light": BasketShoppingMinusIconLightSharp,
    "regular": BasketShoppingMinusIconRegularSharp,
    "solid": BasketShoppingMinusIconSolidSharp,
    "thin": BasketShoppingMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": BasketShoppingMinusIconLightSharpDuotone,
    "regular": BasketShoppingMinusIconRegularSharpDuotone,
    "solid": BasketShoppingMinusIconSolidSharpDuotone,
    "thin": BasketShoppingMinusIconThinSharpDuotone,
  },
};

export const BasketShoppingMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
