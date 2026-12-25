import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartCircleExclamationIconLight as CartCircleExclamationIconLightClassic, CartCircleExclamationIconRegular as CartCircleExclamationIconRegularClassic, CartCircleExclamationIconSolid as CartCircleExclamationIconSolidClassic, CartCircleExclamationIconThin as CartCircleExclamationIconThinClassic } from "../static/classic/c.js";
import { CartCircleExclamationIconDefault as CartCircleExclamationIconDefaultDuotone, CartCircleExclamationIconLight as CartCircleExclamationIconLightDuotone, CartCircleExclamationIconRegular as CartCircleExclamationIconRegularDuotone, CartCircleExclamationIconThin as CartCircleExclamationIconThinDuotone } from "../static/duotone/c.js";
import { CartCircleExclamationIconLight as CartCircleExclamationIconLightSharp, CartCircleExclamationIconRegular as CartCircleExclamationIconRegularSharp, CartCircleExclamationIconSolid as CartCircleExclamationIconSolidSharp, CartCircleExclamationIconThin as CartCircleExclamationIconThinSharp } from "../static/sharp/c.js";
import { CartCircleExclamationIconLight as CartCircleExclamationIconLightSharpDuotone, CartCircleExclamationIconRegular as CartCircleExclamationIconRegularSharpDuotone, CartCircleExclamationIconSolid as CartCircleExclamationIconSolidSharpDuotone, CartCircleExclamationIconThin as CartCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartCircleExclamationIconLightClassic,
    "regular": CartCircleExclamationIconRegularClassic,
    "solid": CartCircleExclamationIconSolidClassic,
    "thin": CartCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": CartCircleExclamationIconDefaultDuotone,
    "light": CartCircleExclamationIconLightDuotone,
    "regular": CartCircleExclamationIconRegularDuotone,
    "thin": CartCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": CartCircleExclamationIconLightSharp,
    "regular": CartCircleExclamationIconRegularSharp,
    "solid": CartCircleExclamationIconSolidSharp,
    "thin": CartCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartCircleExclamationIconLightSharpDuotone,
    "regular": CartCircleExclamationIconRegularSharpDuotone,
    "solid": CartCircleExclamationIconSolidSharpDuotone,
    "thin": CartCircleExclamationIconThinSharpDuotone,
  },
};

export const CartCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
