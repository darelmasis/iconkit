import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BasketShoppingIconLight as BasketShoppingIconLightClassic, BasketShoppingIconRegular as BasketShoppingIconRegularClassic, BasketShoppingIconSolid as BasketShoppingIconSolidClassic, BasketShoppingIconThin as BasketShoppingIconThinClassic } from "../static/classic/b.js";
import { BasketShoppingIconDefault as BasketShoppingIconDefaultDuotone, BasketShoppingIconLight as BasketShoppingIconLightDuotone, BasketShoppingIconRegular as BasketShoppingIconRegularDuotone, BasketShoppingIconThin as BasketShoppingIconThinDuotone } from "../static/duotone/b.js";
import { BasketShoppingIconLight as BasketShoppingIconLightSharp, BasketShoppingIconRegular as BasketShoppingIconRegularSharp, BasketShoppingIconSolid as BasketShoppingIconSolidSharp, BasketShoppingIconThin as BasketShoppingIconThinSharp } from "../static/sharp/b.js";
import { BasketShoppingIconLight as BasketShoppingIconLightSharpDuotone, BasketShoppingIconRegular as BasketShoppingIconRegularSharpDuotone, BasketShoppingIconSolid as BasketShoppingIconSolidSharpDuotone, BasketShoppingIconThin as BasketShoppingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BasketShoppingIconLightClassic,
    "regular": BasketShoppingIconRegularClassic,
    "solid": BasketShoppingIconSolidClassic,
    "thin": BasketShoppingIconThinClassic,
  },
  "duotone": {
    "default": BasketShoppingIconDefaultDuotone,
    "light": BasketShoppingIconLightDuotone,
    "regular": BasketShoppingIconRegularDuotone,
    "thin": BasketShoppingIconThinDuotone,
  },
  "sharp": {
    "light": BasketShoppingIconLightSharp,
    "regular": BasketShoppingIconRegularSharp,
    "solid": BasketShoppingIconSolidSharp,
    "thin": BasketShoppingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BasketShoppingIconLightSharpDuotone,
    "regular": BasketShoppingIconRegularSharpDuotone,
    "solid": BasketShoppingIconSolidSharpDuotone,
    "thin": BasketShoppingIconThinSharpDuotone,
  },
};

export const BasketShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
