import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartMinusIconLight as CartMinusIconLightClassic, CartMinusIconRegular as CartMinusIconRegularClassic, CartMinusIconSolid as CartMinusIconSolidClassic, CartMinusIconThin as CartMinusIconThinClassic } from "../static/classic/c.js";
import { CartMinusIconDefault as CartMinusIconDefaultDuotone, CartMinusIconLight as CartMinusIconLightDuotone, CartMinusIconRegular as CartMinusIconRegularDuotone, CartMinusIconThin as CartMinusIconThinDuotone } from "../static/duotone/c.js";
import { CartMinusIconLight as CartMinusIconLightSharp, CartMinusIconRegular as CartMinusIconRegularSharp, CartMinusIconSolid as CartMinusIconSolidSharp, CartMinusIconThin as CartMinusIconThinSharp } from "../static/sharp/c.js";
import { CartMinusIconLight as CartMinusIconLightSharpDuotone, CartMinusIconRegular as CartMinusIconRegularSharpDuotone, CartMinusIconSolid as CartMinusIconSolidSharpDuotone, CartMinusIconThin as CartMinusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartMinusIconLightClassic,
    "regular": CartMinusIconRegularClassic,
    "solid": CartMinusIconSolidClassic,
    "thin": CartMinusIconThinClassic,
  },
  "duotone": {
    "default": CartMinusIconDefaultDuotone,
    "light": CartMinusIconLightDuotone,
    "regular": CartMinusIconRegularDuotone,
    "thin": CartMinusIconThinDuotone,
  },
  "sharp": {
    "light": CartMinusIconLightSharp,
    "regular": CartMinusIconRegularSharp,
    "solid": CartMinusIconSolidSharp,
    "thin": CartMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartMinusIconLightSharpDuotone,
    "regular": CartMinusIconRegularSharpDuotone,
    "solid": CartMinusIconSolidSharpDuotone,
    "thin": CartMinusIconThinSharpDuotone,
  },
};

export const CartMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
