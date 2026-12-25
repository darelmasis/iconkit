import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartCircleArrowUpIconLight as CartCircleArrowUpIconLightClassic, CartCircleArrowUpIconRegular as CartCircleArrowUpIconRegularClassic, CartCircleArrowUpIconSolid as CartCircleArrowUpIconSolidClassic, CartCircleArrowUpIconThin as CartCircleArrowUpIconThinClassic } from "../static/classic/c.js";
import { CartCircleArrowUpIconDefault as CartCircleArrowUpIconDefaultDuotone, CartCircleArrowUpIconLight as CartCircleArrowUpIconLightDuotone, CartCircleArrowUpIconRegular as CartCircleArrowUpIconRegularDuotone, CartCircleArrowUpIconThin as CartCircleArrowUpIconThinDuotone } from "../static/duotone/c.js";
import { CartCircleArrowUpIconLight as CartCircleArrowUpIconLightSharp, CartCircleArrowUpIconRegular as CartCircleArrowUpIconRegularSharp, CartCircleArrowUpIconSolid as CartCircleArrowUpIconSolidSharp, CartCircleArrowUpIconThin as CartCircleArrowUpIconThinSharp } from "../static/sharp/c.js";
import { CartCircleArrowUpIconLight as CartCircleArrowUpIconLightSharpDuotone, CartCircleArrowUpIconRegular as CartCircleArrowUpIconRegularSharpDuotone, CartCircleArrowUpIconSolid as CartCircleArrowUpIconSolidSharpDuotone, CartCircleArrowUpIconThin as CartCircleArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartCircleArrowUpIconLightClassic,
    "regular": CartCircleArrowUpIconRegularClassic,
    "solid": CartCircleArrowUpIconSolidClassic,
    "thin": CartCircleArrowUpIconThinClassic,
  },
  "duotone": {
    "default": CartCircleArrowUpIconDefaultDuotone,
    "light": CartCircleArrowUpIconLightDuotone,
    "regular": CartCircleArrowUpIconRegularDuotone,
    "thin": CartCircleArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": CartCircleArrowUpIconLightSharp,
    "regular": CartCircleArrowUpIconRegularSharp,
    "solid": CartCircleArrowUpIconSolidSharp,
    "thin": CartCircleArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartCircleArrowUpIconLightSharpDuotone,
    "regular": CartCircleArrowUpIconRegularSharpDuotone,
    "solid": CartCircleArrowUpIconSolidSharpDuotone,
    "thin": CartCircleArrowUpIconThinSharpDuotone,
  },
};

export const CartCircleArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
