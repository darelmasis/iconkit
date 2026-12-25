import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartArrowDownIconLight as CartArrowDownIconLightClassic, CartArrowDownIconRegular as CartArrowDownIconRegularClassic, CartArrowDownIconSolid as CartArrowDownIconSolidClassic, CartArrowDownIconThin as CartArrowDownIconThinClassic } from "../static/classic/c.js";
import { CartArrowDownIconDefault as CartArrowDownIconDefaultDuotone, CartArrowDownIconLight as CartArrowDownIconLightDuotone, CartArrowDownIconRegular as CartArrowDownIconRegularDuotone, CartArrowDownIconThin as CartArrowDownIconThinDuotone } from "../static/duotone/c.js";
import { CartArrowDownIconLight as CartArrowDownIconLightSharp, CartArrowDownIconRegular as CartArrowDownIconRegularSharp, CartArrowDownIconSolid as CartArrowDownIconSolidSharp, CartArrowDownIconThin as CartArrowDownIconThinSharp } from "../static/sharp/c.js";
import { CartArrowDownIconLight as CartArrowDownIconLightSharpDuotone, CartArrowDownIconRegular as CartArrowDownIconRegularSharpDuotone, CartArrowDownIconSolid as CartArrowDownIconSolidSharpDuotone, CartArrowDownIconThin as CartArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartArrowDownIconLightClassic,
    "regular": CartArrowDownIconRegularClassic,
    "solid": CartArrowDownIconSolidClassic,
    "thin": CartArrowDownIconThinClassic,
  },
  "duotone": {
    "default": CartArrowDownIconDefaultDuotone,
    "light": CartArrowDownIconLightDuotone,
    "regular": CartArrowDownIconRegularDuotone,
    "thin": CartArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": CartArrowDownIconLightSharp,
    "regular": CartArrowDownIconRegularSharp,
    "solid": CartArrowDownIconSolidSharp,
    "thin": CartArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartArrowDownIconLightSharpDuotone,
    "regular": CartArrowDownIconRegularSharpDuotone,
    "solid": CartArrowDownIconSolidSharpDuotone,
    "thin": CartArrowDownIconThinSharpDuotone,
  },
};

export const CartArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
