import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BagShoppingMinusIconLight as BagShoppingMinusIconLightClassic, BagShoppingMinusIconRegular as BagShoppingMinusIconRegularClassic, BagShoppingMinusIconSolid as BagShoppingMinusIconSolidClassic, BagShoppingMinusIconThin as BagShoppingMinusIconThinClassic } from "../static/classic/b.js";
import { BagShoppingMinusIconDefault as BagShoppingMinusIconDefaultDuotone, BagShoppingMinusIconLight as BagShoppingMinusIconLightDuotone, BagShoppingMinusIconRegular as BagShoppingMinusIconRegularDuotone, BagShoppingMinusIconThin as BagShoppingMinusIconThinDuotone } from "../static/duotone/b.js";
import { BagShoppingMinusIconLight as BagShoppingMinusIconLightSharp, BagShoppingMinusIconRegular as BagShoppingMinusIconRegularSharp, BagShoppingMinusIconSolid as BagShoppingMinusIconSolidSharp, BagShoppingMinusIconThin as BagShoppingMinusIconThinSharp } from "../static/sharp/b.js";
import { BagShoppingMinusIconLight as BagShoppingMinusIconLightSharpDuotone, BagShoppingMinusIconRegular as BagShoppingMinusIconRegularSharpDuotone, BagShoppingMinusIconSolid as BagShoppingMinusIconSolidSharpDuotone, BagShoppingMinusIconThin as BagShoppingMinusIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BagShoppingMinusIconLightClassic,
    "regular": BagShoppingMinusIconRegularClassic,
    "solid": BagShoppingMinusIconSolidClassic,
    "thin": BagShoppingMinusIconThinClassic,
  },
  "duotone": {
    "default": BagShoppingMinusIconDefaultDuotone,
    "light": BagShoppingMinusIconLightDuotone,
    "regular": BagShoppingMinusIconRegularDuotone,
    "thin": BagShoppingMinusIconThinDuotone,
  },
  "sharp": {
    "light": BagShoppingMinusIconLightSharp,
    "regular": BagShoppingMinusIconRegularSharp,
    "solid": BagShoppingMinusIconSolidSharp,
    "thin": BagShoppingMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": BagShoppingMinusIconLightSharpDuotone,
    "regular": BagShoppingMinusIconRegularSharpDuotone,
    "solid": BagShoppingMinusIconSolidSharpDuotone,
    "thin": BagShoppingMinusIconThinSharpDuotone,
  },
};

export const BagShoppingMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
