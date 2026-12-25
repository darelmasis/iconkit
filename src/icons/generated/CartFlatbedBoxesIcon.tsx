import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartFlatbedBoxesIconLight as CartFlatbedBoxesIconLightClassic, CartFlatbedBoxesIconRegular as CartFlatbedBoxesIconRegularClassic, CartFlatbedBoxesIconSolid as CartFlatbedBoxesIconSolidClassic, CartFlatbedBoxesIconThin as CartFlatbedBoxesIconThinClassic } from "../static/classic/c.js";
import { CartFlatbedBoxesIconDefault as CartFlatbedBoxesIconDefaultDuotone, CartFlatbedBoxesIconLight as CartFlatbedBoxesIconLightDuotone, CartFlatbedBoxesIconRegular as CartFlatbedBoxesIconRegularDuotone, CartFlatbedBoxesIconThin as CartFlatbedBoxesIconThinDuotone } from "../static/duotone/c.js";
import { CartFlatbedBoxesIconLight as CartFlatbedBoxesIconLightSharp, CartFlatbedBoxesIconRegular as CartFlatbedBoxesIconRegularSharp, CartFlatbedBoxesIconSolid as CartFlatbedBoxesIconSolidSharp, CartFlatbedBoxesIconThin as CartFlatbedBoxesIconThinSharp } from "../static/sharp/c.js";
import { CartFlatbedBoxesIconLight as CartFlatbedBoxesIconLightSharpDuotone, CartFlatbedBoxesIconRegular as CartFlatbedBoxesIconRegularSharpDuotone, CartFlatbedBoxesIconSolid as CartFlatbedBoxesIconSolidSharpDuotone, CartFlatbedBoxesIconThin as CartFlatbedBoxesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartFlatbedBoxesIconLightClassic,
    "regular": CartFlatbedBoxesIconRegularClassic,
    "solid": CartFlatbedBoxesIconSolidClassic,
    "thin": CartFlatbedBoxesIconThinClassic,
  },
  "duotone": {
    "default": CartFlatbedBoxesIconDefaultDuotone,
    "light": CartFlatbedBoxesIconLightDuotone,
    "regular": CartFlatbedBoxesIconRegularDuotone,
    "thin": CartFlatbedBoxesIconThinDuotone,
  },
  "sharp": {
    "light": CartFlatbedBoxesIconLightSharp,
    "regular": CartFlatbedBoxesIconRegularSharp,
    "solid": CartFlatbedBoxesIconSolidSharp,
    "thin": CartFlatbedBoxesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartFlatbedBoxesIconLightSharpDuotone,
    "regular": CartFlatbedBoxesIconRegularSharpDuotone,
    "solid": CartFlatbedBoxesIconSolidSharpDuotone,
    "thin": CartFlatbedBoxesIconThinSharpDuotone,
  },
};

export const CartFlatbedBoxesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
