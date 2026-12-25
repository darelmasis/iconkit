import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartFlatbedIconLight as CartFlatbedIconLightClassic, CartFlatbedIconRegular as CartFlatbedIconRegularClassic, CartFlatbedIconSolid as CartFlatbedIconSolidClassic, CartFlatbedIconThin as CartFlatbedIconThinClassic } from "../static/classic/c.js";
import { CartFlatbedIconDefault as CartFlatbedIconDefaultDuotone, CartFlatbedIconLight as CartFlatbedIconLightDuotone, CartFlatbedIconRegular as CartFlatbedIconRegularDuotone, CartFlatbedIconThin as CartFlatbedIconThinDuotone } from "../static/duotone/c.js";
import { CartFlatbedIconLight as CartFlatbedIconLightSharp, CartFlatbedIconRegular as CartFlatbedIconRegularSharp, CartFlatbedIconSolid as CartFlatbedIconSolidSharp, CartFlatbedIconThin as CartFlatbedIconThinSharp } from "../static/sharp/c.js";
import { CartFlatbedIconLight as CartFlatbedIconLightSharpDuotone, CartFlatbedIconRegular as CartFlatbedIconRegularSharpDuotone, CartFlatbedIconSolid as CartFlatbedIconSolidSharpDuotone, CartFlatbedIconThin as CartFlatbedIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartFlatbedIconLightClassic,
    "regular": CartFlatbedIconRegularClassic,
    "solid": CartFlatbedIconSolidClassic,
    "thin": CartFlatbedIconThinClassic,
  },
  "duotone": {
    "default": CartFlatbedIconDefaultDuotone,
    "light": CartFlatbedIconLightDuotone,
    "regular": CartFlatbedIconRegularDuotone,
    "thin": CartFlatbedIconThinDuotone,
  },
  "sharp": {
    "light": CartFlatbedIconLightSharp,
    "regular": CartFlatbedIconRegularSharp,
    "solid": CartFlatbedIconSolidSharp,
    "thin": CartFlatbedIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartFlatbedIconLightSharpDuotone,
    "regular": CartFlatbedIconRegularSharpDuotone,
    "solid": CartFlatbedIconSolidSharpDuotone,
    "thin": CartFlatbedIconThinSharpDuotone,
  },
};

export const CartFlatbedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
