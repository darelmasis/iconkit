import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartPlusIconLight as CartPlusIconLightClassic, CartPlusIconRegular as CartPlusIconRegularClassic, CartPlusIconSolid as CartPlusIconSolidClassic, CartPlusIconThin as CartPlusIconThinClassic } from "../static/classic/c.js";
import { CartPlusIconDefault as CartPlusIconDefaultDuotone, CartPlusIconLight as CartPlusIconLightDuotone, CartPlusIconRegular as CartPlusIconRegularDuotone, CartPlusIconThin as CartPlusIconThinDuotone } from "../static/duotone/c.js";
import { CartPlusIconLight as CartPlusIconLightSharp, CartPlusIconRegular as CartPlusIconRegularSharp, CartPlusIconSolid as CartPlusIconSolidSharp, CartPlusIconThin as CartPlusIconThinSharp } from "../static/sharp/c.js";
import { CartPlusIconLight as CartPlusIconLightSharpDuotone, CartPlusIconRegular as CartPlusIconRegularSharpDuotone, CartPlusIconSolid as CartPlusIconSolidSharpDuotone, CartPlusIconThin as CartPlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartPlusIconLightClassic,
    "regular": CartPlusIconRegularClassic,
    "solid": CartPlusIconSolidClassic,
    "thin": CartPlusIconThinClassic,
  },
  "duotone": {
    "default": CartPlusIconDefaultDuotone,
    "light": CartPlusIconLightDuotone,
    "regular": CartPlusIconRegularDuotone,
    "thin": CartPlusIconThinDuotone,
  },
  "sharp": {
    "light": CartPlusIconLightSharp,
    "regular": CartPlusIconRegularSharp,
    "solid": CartPlusIconSolidSharp,
    "thin": CartPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartPlusIconLightSharpDuotone,
    "regular": CartPlusIconRegularSharpDuotone,
    "solid": CartPlusIconSolidSharpDuotone,
    "thin": CartPlusIconThinSharpDuotone,
  },
};

export const CartPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
