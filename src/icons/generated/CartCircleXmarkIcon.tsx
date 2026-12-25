import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartCircleXmarkIconLight as CartCircleXmarkIconLightClassic, CartCircleXmarkIconRegular as CartCircleXmarkIconRegularClassic, CartCircleXmarkIconSolid as CartCircleXmarkIconSolidClassic, CartCircleXmarkIconThin as CartCircleXmarkIconThinClassic } from "../static/classic/c.js";
import { CartCircleXmarkIconDefault as CartCircleXmarkIconDefaultDuotone, CartCircleXmarkIconLight as CartCircleXmarkIconLightDuotone, CartCircleXmarkIconRegular as CartCircleXmarkIconRegularDuotone, CartCircleXmarkIconThin as CartCircleXmarkIconThinDuotone } from "../static/duotone/c.js";
import { CartCircleXmarkIconLight as CartCircleXmarkIconLightSharp, CartCircleXmarkIconRegular as CartCircleXmarkIconRegularSharp, CartCircleXmarkIconSolid as CartCircleXmarkIconSolidSharp, CartCircleXmarkIconThin as CartCircleXmarkIconThinSharp } from "../static/sharp/c.js";
import { CartCircleXmarkIconLight as CartCircleXmarkIconLightSharpDuotone, CartCircleXmarkIconRegular as CartCircleXmarkIconRegularSharpDuotone, CartCircleXmarkIconSolid as CartCircleXmarkIconSolidSharpDuotone, CartCircleXmarkIconThin as CartCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartCircleXmarkIconLightClassic,
    "regular": CartCircleXmarkIconRegularClassic,
    "solid": CartCircleXmarkIconSolidClassic,
    "thin": CartCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": CartCircleXmarkIconDefaultDuotone,
    "light": CartCircleXmarkIconLightDuotone,
    "regular": CartCircleXmarkIconRegularDuotone,
    "thin": CartCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": CartCircleXmarkIconLightSharp,
    "regular": CartCircleXmarkIconRegularSharp,
    "solid": CartCircleXmarkIconSolidSharp,
    "thin": CartCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartCircleXmarkIconLightSharpDuotone,
    "regular": CartCircleXmarkIconRegularSharpDuotone,
    "solid": CartCircleXmarkIconSolidSharpDuotone,
    "thin": CartCircleXmarkIconThinSharpDuotone,
  },
};

export const CartCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
