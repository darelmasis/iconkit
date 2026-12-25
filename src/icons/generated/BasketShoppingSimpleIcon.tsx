import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BasketShoppingSimpleIconLight as BasketShoppingSimpleIconLightClassic, BasketShoppingSimpleIconRegular as BasketShoppingSimpleIconRegularClassic, BasketShoppingSimpleIconSolid as BasketShoppingSimpleIconSolidClassic, BasketShoppingSimpleIconThin as BasketShoppingSimpleIconThinClassic } from "../static/classic/b.js";
import { BasketShoppingSimpleIconDefault as BasketShoppingSimpleIconDefaultDuotone, BasketShoppingSimpleIconLight as BasketShoppingSimpleIconLightDuotone, BasketShoppingSimpleIconRegular as BasketShoppingSimpleIconRegularDuotone, BasketShoppingSimpleIconThin as BasketShoppingSimpleIconThinDuotone } from "../static/duotone/b.js";
import { BasketShoppingSimpleIconLight as BasketShoppingSimpleIconLightSharp, BasketShoppingSimpleIconRegular as BasketShoppingSimpleIconRegularSharp, BasketShoppingSimpleIconSolid as BasketShoppingSimpleIconSolidSharp, BasketShoppingSimpleIconThin as BasketShoppingSimpleIconThinSharp } from "../static/sharp/b.js";
import { BasketShoppingSimpleIconLight as BasketShoppingSimpleIconLightSharpDuotone, BasketShoppingSimpleIconRegular as BasketShoppingSimpleIconRegularSharpDuotone, BasketShoppingSimpleIconSolid as BasketShoppingSimpleIconSolidSharpDuotone, BasketShoppingSimpleIconThin as BasketShoppingSimpleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BasketShoppingSimpleIconLightClassic,
    "regular": BasketShoppingSimpleIconRegularClassic,
    "solid": BasketShoppingSimpleIconSolidClassic,
    "thin": BasketShoppingSimpleIconThinClassic,
  },
  "duotone": {
    "default": BasketShoppingSimpleIconDefaultDuotone,
    "light": BasketShoppingSimpleIconLightDuotone,
    "regular": BasketShoppingSimpleIconRegularDuotone,
    "thin": BasketShoppingSimpleIconThinDuotone,
  },
  "sharp": {
    "light": BasketShoppingSimpleIconLightSharp,
    "regular": BasketShoppingSimpleIconRegularSharp,
    "solid": BasketShoppingSimpleIconSolidSharp,
    "thin": BasketShoppingSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BasketShoppingSimpleIconLightSharpDuotone,
    "regular": BasketShoppingSimpleIconRegularSharpDuotone,
    "solid": BasketShoppingSimpleIconSolidSharpDuotone,
    "thin": BasketShoppingSimpleIconThinSharpDuotone,
  },
};

export const BasketShoppingSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
