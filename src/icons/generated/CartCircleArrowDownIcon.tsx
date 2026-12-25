import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartCircleArrowDownIconLight as CartCircleArrowDownIconLightClassic, CartCircleArrowDownIconRegular as CartCircleArrowDownIconRegularClassic, CartCircleArrowDownIconSolid as CartCircleArrowDownIconSolidClassic, CartCircleArrowDownIconThin as CartCircleArrowDownIconThinClassic } from "../static/classic/c.js";
import { CartCircleArrowDownIconDefault as CartCircleArrowDownIconDefaultDuotone, CartCircleArrowDownIconLight as CartCircleArrowDownIconLightDuotone, CartCircleArrowDownIconRegular as CartCircleArrowDownIconRegularDuotone, CartCircleArrowDownIconThin as CartCircleArrowDownIconThinDuotone } from "../static/duotone/c.js";
import { CartCircleArrowDownIconLight as CartCircleArrowDownIconLightSharp, CartCircleArrowDownIconRegular as CartCircleArrowDownIconRegularSharp, CartCircleArrowDownIconSolid as CartCircleArrowDownIconSolidSharp, CartCircleArrowDownIconThin as CartCircleArrowDownIconThinSharp } from "../static/sharp/c.js";
import { CartCircleArrowDownIconLight as CartCircleArrowDownIconLightSharpDuotone, CartCircleArrowDownIconRegular as CartCircleArrowDownIconRegularSharpDuotone, CartCircleArrowDownIconSolid as CartCircleArrowDownIconSolidSharpDuotone, CartCircleArrowDownIconThin as CartCircleArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartCircleArrowDownIconLightClassic,
    "regular": CartCircleArrowDownIconRegularClassic,
    "solid": CartCircleArrowDownIconSolidClassic,
    "thin": CartCircleArrowDownIconThinClassic,
  },
  "duotone": {
    "default": CartCircleArrowDownIconDefaultDuotone,
    "light": CartCircleArrowDownIconLightDuotone,
    "regular": CartCircleArrowDownIconRegularDuotone,
    "thin": CartCircleArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": CartCircleArrowDownIconLightSharp,
    "regular": CartCircleArrowDownIconRegularSharp,
    "solid": CartCircleArrowDownIconSolidSharp,
    "thin": CartCircleArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartCircleArrowDownIconLightSharpDuotone,
    "regular": CartCircleArrowDownIconRegularSharpDuotone,
    "solid": CartCircleArrowDownIconSolidSharpDuotone,
    "thin": CartCircleArrowDownIconThinSharpDuotone,
  },
};

export const CartCircleArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
