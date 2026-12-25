import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartArrowUpIconLight as CartArrowUpIconLightClassic, CartArrowUpIconRegular as CartArrowUpIconRegularClassic, CartArrowUpIconSolid as CartArrowUpIconSolidClassic, CartArrowUpIconThin as CartArrowUpIconThinClassic } from "../static/classic/c.js";
import { CartArrowUpIconDefault as CartArrowUpIconDefaultDuotone, CartArrowUpIconLight as CartArrowUpIconLightDuotone, CartArrowUpIconRegular as CartArrowUpIconRegularDuotone, CartArrowUpIconThin as CartArrowUpIconThinDuotone } from "../static/duotone/c.js";
import { CartArrowUpIconLight as CartArrowUpIconLightSharp, CartArrowUpIconRegular as CartArrowUpIconRegularSharp, CartArrowUpIconSolid as CartArrowUpIconSolidSharp, CartArrowUpIconThin as CartArrowUpIconThinSharp } from "../static/sharp/c.js";
import { CartArrowUpIconLight as CartArrowUpIconLightSharpDuotone, CartArrowUpIconRegular as CartArrowUpIconRegularSharpDuotone, CartArrowUpIconSolid as CartArrowUpIconSolidSharpDuotone, CartArrowUpIconThin as CartArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartArrowUpIconLightClassic,
    "regular": CartArrowUpIconRegularClassic,
    "solid": CartArrowUpIconSolidClassic,
    "thin": CartArrowUpIconThinClassic,
  },
  "duotone": {
    "default": CartArrowUpIconDefaultDuotone,
    "light": CartArrowUpIconLightDuotone,
    "regular": CartArrowUpIconRegularDuotone,
    "thin": CartArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": CartArrowUpIconLightSharp,
    "regular": CartArrowUpIconRegularSharp,
    "solid": CartArrowUpIconSolidSharp,
    "thin": CartArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartArrowUpIconLightSharpDuotone,
    "regular": CartArrowUpIconRegularSharpDuotone,
    "solid": CartArrowUpIconSolidSharpDuotone,
    "thin": CartArrowUpIconThinSharpDuotone,
  },
};

export const CartArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
