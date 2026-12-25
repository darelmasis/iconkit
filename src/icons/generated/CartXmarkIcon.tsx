import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartXmarkIconLight as CartXmarkIconLightClassic, CartXmarkIconRegular as CartXmarkIconRegularClassic, CartXmarkIconSolid as CartXmarkIconSolidClassic, CartXmarkIconThin as CartXmarkIconThinClassic } from "../static/classic/c.js";
import { CartXmarkIconDefault as CartXmarkIconDefaultDuotone, CartXmarkIconLight as CartXmarkIconLightDuotone, CartXmarkIconRegular as CartXmarkIconRegularDuotone, CartXmarkIconThin as CartXmarkIconThinDuotone } from "../static/duotone/c.js";
import { CartXmarkIconLight as CartXmarkIconLightSharp, CartXmarkIconRegular as CartXmarkIconRegularSharp, CartXmarkIconSolid as CartXmarkIconSolidSharp, CartXmarkIconThin as CartXmarkIconThinSharp } from "../static/sharp/c.js";
import { CartXmarkIconLight as CartXmarkIconLightSharpDuotone, CartXmarkIconRegular as CartXmarkIconRegularSharpDuotone, CartXmarkIconSolid as CartXmarkIconSolidSharpDuotone, CartXmarkIconThin as CartXmarkIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartXmarkIconLightClassic,
    "regular": CartXmarkIconRegularClassic,
    "solid": CartXmarkIconSolidClassic,
    "thin": CartXmarkIconThinClassic,
  },
  "duotone": {
    "default": CartXmarkIconDefaultDuotone,
    "light": CartXmarkIconLightDuotone,
    "regular": CartXmarkIconRegularDuotone,
    "thin": CartXmarkIconThinDuotone,
  },
  "sharp": {
    "light": CartXmarkIconLightSharp,
    "regular": CartXmarkIconRegularSharp,
    "solid": CartXmarkIconSolidSharp,
    "thin": CartXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartXmarkIconLightSharpDuotone,
    "regular": CartXmarkIconRegularSharpDuotone,
    "solid": CartXmarkIconSolidSharpDuotone,
    "thin": CartXmarkIconThinSharpDuotone,
  },
};

export const CartXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
