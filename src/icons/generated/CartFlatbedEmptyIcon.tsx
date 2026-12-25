import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartFlatbedEmptyIconLight as CartFlatbedEmptyIconLightClassic, CartFlatbedEmptyIconRegular as CartFlatbedEmptyIconRegularClassic, CartFlatbedEmptyIconSolid as CartFlatbedEmptyIconSolidClassic, CartFlatbedEmptyIconThin as CartFlatbedEmptyIconThinClassic } from "../static/classic/c.js";
import { CartFlatbedEmptyIconDefault as CartFlatbedEmptyIconDefaultDuotone, CartFlatbedEmptyIconLight as CartFlatbedEmptyIconLightDuotone, CartFlatbedEmptyIconRegular as CartFlatbedEmptyIconRegularDuotone, CartFlatbedEmptyIconThin as CartFlatbedEmptyIconThinDuotone } from "../static/duotone/c.js";
import { CartFlatbedEmptyIconLight as CartFlatbedEmptyIconLightSharp, CartFlatbedEmptyIconRegular as CartFlatbedEmptyIconRegularSharp, CartFlatbedEmptyIconSolid as CartFlatbedEmptyIconSolidSharp, CartFlatbedEmptyIconThin as CartFlatbedEmptyIconThinSharp } from "../static/sharp/c.js";
import { CartFlatbedEmptyIconLight as CartFlatbedEmptyIconLightSharpDuotone, CartFlatbedEmptyIconRegular as CartFlatbedEmptyIconRegularSharpDuotone, CartFlatbedEmptyIconSolid as CartFlatbedEmptyIconSolidSharpDuotone, CartFlatbedEmptyIconThin as CartFlatbedEmptyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartFlatbedEmptyIconLightClassic,
    "regular": CartFlatbedEmptyIconRegularClassic,
    "solid": CartFlatbedEmptyIconSolidClassic,
    "thin": CartFlatbedEmptyIconThinClassic,
  },
  "duotone": {
    "default": CartFlatbedEmptyIconDefaultDuotone,
    "light": CartFlatbedEmptyIconLightDuotone,
    "regular": CartFlatbedEmptyIconRegularDuotone,
    "thin": CartFlatbedEmptyIconThinDuotone,
  },
  "sharp": {
    "light": CartFlatbedEmptyIconLightSharp,
    "regular": CartFlatbedEmptyIconRegularSharp,
    "solid": CartFlatbedEmptyIconSolidSharp,
    "thin": CartFlatbedEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartFlatbedEmptyIconLightSharpDuotone,
    "regular": CartFlatbedEmptyIconRegularSharpDuotone,
    "solid": CartFlatbedEmptyIconSolidSharpDuotone,
    "thin": CartFlatbedEmptyIconThinSharpDuotone,
  },
};

export const CartFlatbedEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
