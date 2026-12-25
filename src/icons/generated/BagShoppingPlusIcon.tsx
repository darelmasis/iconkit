import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BagShoppingPlusIconLight as BagShoppingPlusIconLightClassic, BagShoppingPlusIconRegular as BagShoppingPlusIconRegularClassic, BagShoppingPlusIconSolid as BagShoppingPlusIconSolidClassic, BagShoppingPlusIconThin as BagShoppingPlusIconThinClassic } from "../static/classic/b.js";
import { BagShoppingPlusIconDefault as BagShoppingPlusIconDefaultDuotone, BagShoppingPlusIconLight as BagShoppingPlusIconLightDuotone, BagShoppingPlusIconRegular as BagShoppingPlusIconRegularDuotone, BagShoppingPlusIconThin as BagShoppingPlusIconThinDuotone } from "../static/duotone/b.js";
import { BagShoppingPlusIconLight as BagShoppingPlusIconLightSharp, BagShoppingPlusIconRegular as BagShoppingPlusIconRegularSharp, BagShoppingPlusIconSolid as BagShoppingPlusIconSolidSharp, BagShoppingPlusIconThin as BagShoppingPlusIconThinSharp } from "../static/sharp/b.js";
import { BagShoppingPlusIconLight as BagShoppingPlusIconLightSharpDuotone, BagShoppingPlusIconRegular as BagShoppingPlusIconRegularSharpDuotone, BagShoppingPlusIconSolid as BagShoppingPlusIconSolidSharpDuotone, BagShoppingPlusIconThin as BagShoppingPlusIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BagShoppingPlusIconLightClassic,
    "regular": BagShoppingPlusIconRegularClassic,
    "solid": BagShoppingPlusIconSolidClassic,
    "thin": BagShoppingPlusIconThinClassic,
  },
  "duotone": {
    "default": BagShoppingPlusIconDefaultDuotone,
    "light": BagShoppingPlusIconLightDuotone,
    "regular": BagShoppingPlusIconRegularDuotone,
    "thin": BagShoppingPlusIconThinDuotone,
  },
  "sharp": {
    "light": BagShoppingPlusIconLightSharp,
    "regular": BagShoppingPlusIconRegularSharp,
    "solid": BagShoppingPlusIconSolidSharp,
    "thin": BagShoppingPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": BagShoppingPlusIconLightSharpDuotone,
    "regular": BagShoppingPlusIconRegularSharpDuotone,
    "solid": BagShoppingPlusIconSolidSharpDuotone,
    "thin": BagShoppingPlusIconThinSharpDuotone,
  },
};

export const BagShoppingPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
