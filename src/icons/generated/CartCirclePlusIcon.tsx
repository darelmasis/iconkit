import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CartCirclePlusIconLight as CartCirclePlusIconLightClassic, CartCirclePlusIconRegular as CartCirclePlusIconRegularClassic, CartCirclePlusIconSolid as CartCirclePlusIconSolidClassic, CartCirclePlusIconThin as CartCirclePlusIconThinClassic } from "../static/classic/c.js";
import { CartCirclePlusIconDefault as CartCirclePlusIconDefaultDuotone, CartCirclePlusIconLight as CartCirclePlusIconLightDuotone, CartCirclePlusIconRegular as CartCirclePlusIconRegularDuotone, CartCirclePlusIconThin as CartCirclePlusIconThinDuotone } from "../static/duotone/c.js";
import { CartCirclePlusIconLight as CartCirclePlusIconLightSharp, CartCirclePlusIconRegular as CartCirclePlusIconRegularSharp, CartCirclePlusIconSolid as CartCirclePlusIconSolidSharp, CartCirclePlusIconThin as CartCirclePlusIconThinSharp } from "../static/sharp/c.js";
import { CartCirclePlusIconLight as CartCirclePlusIconLightSharpDuotone, CartCirclePlusIconRegular as CartCirclePlusIconRegularSharpDuotone, CartCirclePlusIconSolid as CartCirclePlusIconSolidSharpDuotone, CartCirclePlusIconThin as CartCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CartCirclePlusIconLightClassic,
    "regular": CartCirclePlusIconRegularClassic,
    "solid": CartCirclePlusIconSolidClassic,
    "thin": CartCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": CartCirclePlusIconDefaultDuotone,
    "light": CartCirclePlusIconLightDuotone,
    "regular": CartCirclePlusIconRegularDuotone,
    "thin": CartCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": CartCirclePlusIconLightSharp,
    "regular": CartCirclePlusIconRegularSharp,
    "solid": CartCirclePlusIconSolidSharp,
    "thin": CartCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CartCirclePlusIconLightSharpDuotone,
    "regular": CartCirclePlusIconRegularSharpDuotone,
    "solid": CartCirclePlusIconSolidSharpDuotone,
    "thin": CartCirclePlusIconThinSharpDuotone,
  },
};

export const CartCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
