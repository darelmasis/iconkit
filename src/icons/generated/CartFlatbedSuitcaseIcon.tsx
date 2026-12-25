import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartFlatbedSuitcaseIconLight as CartFlatbedSuitcaseIconLightClassic, CartFlatbedSuitcaseIconRegular as CartFlatbedSuitcaseIconRegularClassic, CartFlatbedSuitcaseIconSolid as CartFlatbedSuitcaseIconSolidClassic, CartFlatbedSuitcaseIconThin as CartFlatbedSuitcaseIconThinClassic } from "../static/classic/c.js";
import { CartFlatbedSuitcaseIconDefault as CartFlatbedSuitcaseIconDefaultDuotone, CartFlatbedSuitcaseIconLight as CartFlatbedSuitcaseIconLightDuotone, CartFlatbedSuitcaseIconRegular as CartFlatbedSuitcaseIconRegularDuotone, CartFlatbedSuitcaseIconThin as CartFlatbedSuitcaseIconThinDuotone } from "../static/duotone/c.js";
import { CartFlatbedSuitcaseIconLight as CartFlatbedSuitcaseIconLightSharp, CartFlatbedSuitcaseIconRegular as CartFlatbedSuitcaseIconRegularSharp, CartFlatbedSuitcaseIconSolid as CartFlatbedSuitcaseIconSolidSharp, CartFlatbedSuitcaseIconThin as CartFlatbedSuitcaseIconThinSharp } from "../static/sharp/c.js";
import { CartFlatbedSuitcaseIconLight as CartFlatbedSuitcaseIconLightSharpDuotone, CartFlatbedSuitcaseIconRegular as CartFlatbedSuitcaseIconRegularSharpDuotone, CartFlatbedSuitcaseIconSolid as CartFlatbedSuitcaseIconSolidSharpDuotone, CartFlatbedSuitcaseIconThin as CartFlatbedSuitcaseIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartFlatbedSuitcaseIconLightClassic,
    "regular": CartFlatbedSuitcaseIconRegularClassic,
    "solid": CartFlatbedSuitcaseIconSolidClassic,
    "thin": CartFlatbedSuitcaseIconThinClassic,
  },
  "duotone": {
    "default": CartFlatbedSuitcaseIconDefaultDuotone,
    "light": CartFlatbedSuitcaseIconLightDuotone,
    "regular": CartFlatbedSuitcaseIconRegularDuotone,
    "thin": CartFlatbedSuitcaseIconThinDuotone,
  },
  "sharp": {
    "light": CartFlatbedSuitcaseIconLightSharp,
    "regular": CartFlatbedSuitcaseIconRegularSharp,
    "solid": CartFlatbedSuitcaseIconSolidSharp,
    "thin": CartFlatbedSuitcaseIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartFlatbedSuitcaseIconLightSharpDuotone,
    "regular": CartFlatbedSuitcaseIconRegularSharpDuotone,
    "solid": CartFlatbedSuitcaseIconSolidSharpDuotone,
    "thin": CartFlatbedSuitcaseIconThinSharpDuotone,
  },
};

export const CartFlatbedSuitcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
