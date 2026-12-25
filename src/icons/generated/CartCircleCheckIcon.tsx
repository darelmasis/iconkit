import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartCircleCheckIconLight as CartCircleCheckIconLightClassic, CartCircleCheckIconRegular as CartCircleCheckIconRegularClassic, CartCircleCheckIconSolid as CartCircleCheckIconSolidClassic, CartCircleCheckIconThin as CartCircleCheckIconThinClassic } from "../static/classic/c.js";
import { CartCircleCheckIconDefault as CartCircleCheckIconDefaultDuotone, CartCircleCheckIconLight as CartCircleCheckIconLightDuotone, CartCircleCheckIconRegular as CartCircleCheckIconRegularDuotone, CartCircleCheckIconThin as CartCircleCheckIconThinDuotone } from "../static/duotone/c.js";
import { CartCircleCheckIconLight as CartCircleCheckIconLightSharp, CartCircleCheckIconRegular as CartCircleCheckIconRegularSharp, CartCircleCheckIconSolid as CartCircleCheckIconSolidSharp, CartCircleCheckIconThin as CartCircleCheckIconThinSharp } from "../static/sharp/c.js";
import { CartCircleCheckIconLight as CartCircleCheckIconLightSharpDuotone, CartCircleCheckIconRegular as CartCircleCheckIconRegularSharpDuotone, CartCircleCheckIconSolid as CartCircleCheckIconSolidSharpDuotone, CartCircleCheckIconThin as CartCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartCircleCheckIconLightClassic,
    "regular": CartCircleCheckIconRegularClassic,
    "solid": CartCircleCheckIconSolidClassic,
    "thin": CartCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": CartCircleCheckIconDefaultDuotone,
    "light": CartCircleCheckIconLightDuotone,
    "regular": CartCircleCheckIconRegularDuotone,
    "thin": CartCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": CartCircleCheckIconLightSharp,
    "regular": CartCircleCheckIconRegularSharp,
    "solid": CartCircleCheckIconSolidSharp,
    "thin": CartCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartCircleCheckIconLightSharpDuotone,
    "regular": CartCircleCheckIconRegularSharpDuotone,
    "solid": CartCircleCheckIconSolidSharpDuotone,
    "thin": CartCircleCheckIconThinSharpDuotone,
  },
};

export const CartCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
