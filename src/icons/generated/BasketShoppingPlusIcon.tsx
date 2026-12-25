import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BasketShoppingPlusIconLight as BasketShoppingPlusIconLightClassic, BasketShoppingPlusIconRegular as BasketShoppingPlusIconRegularClassic, BasketShoppingPlusIconSolid as BasketShoppingPlusIconSolidClassic, BasketShoppingPlusIconThin as BasketShoppingPlusIconThinClassic } from "../static/classic/b.js";
import { BasketShoppingPlusIconDefault as BasketShoppingPlusIconDefaultDuotone, BasketShoppingPlusIconLight as BasketShoppingPlusIconLightDuotone, BasketShoppingPlusIconRegular as BasketShoppingPlusIconRegularDuotone, BasketShoppingPlusIconThin as BasketShoppingPlusIconThinDuotone } from "../static/duotone/b.js";
import { BasketShoppingPlusIconLight as BasketShoppingPlusIconLightSharp, BasketShoppingPlusIconRegular as BasketShoppingPlusIconRegularSharp, BasketShoppingPlusIconSolid as BasketShoppingPlusIconSolidSharp, BasketShoppingPlusIconThin as BasketShoppingPlusIconThinSharp } from "../static/sharp/b.js";
import { BasketShoppingPlusIconLight as BasketShoppingPlusIconLightSharpDuotone, BasketShoppingPlusIconRegular as BasketShoppingPlusIconRegularSharpDuotone, BasketShoppingPlusIconSolid as BasketShoppingPlusIconSolidSharpDuotone, BasketShoppingPlusIconThin as BasketShoppingPlusIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BasketShoppingPlusIconLightClassic,
    "regular": BasketShoppingPlusIconRegularClassic,
    "solid": BasketShoppingPlusIconSolidClassic,
    "thin": BasketShoppingPlusIconThinClassic,
  },
  "duotone": {
    "default": BasketShoppingPlusIconDefaultDuotone,
    "light": BasketShoppingPlusIconLightDuotone,
    "regular": BasketShoppingPlusIconRegularDuotone,
    "thin": BasketShoppingPlusIconThinDuotone,
  },
  "sharp": {
    "light": BasketShoppingPlusIconLightSharp,
    "regular": BasketShoppingPlusIconRegularSharp,
    "solid": BasketShoppingPlusIconSolidSharp,
    "thin": BasketShoppingPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": BasketShoppingPlusIconLightSharpDuotone,
    "regular": BasketShoppingPlusIconRegularSharpDuotone,
    "solid": BasketShoppingPlusIconSolidSharpDuotone,
    "thin": BasketShoppingPlusIconThinSharpDuotone,
  },
};

export const BasketShoppingPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
