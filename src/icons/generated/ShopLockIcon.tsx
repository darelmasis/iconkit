import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShopLockIconLight as ShopLockIconLightClassic, ShopLockIconRegular as ShopLockIconRegularClassic, ShopLockIconSolid as ShopLockIconSolidClassic, ShopLockIconThin as ShopLockIconThinClassic } from "../static/classic/s.js";
import { ShopLockIconDefault as ShopLockIconDefaultDuotone, ShopLockIconLight as ShopLockIconLightDuotone, ShopLockIconRegular as ShopLockIconRegularDuotone, ShopLockIconThin as ShopLockIconThinDuotone } from "../static/duotone/s.js";
import { ShopLockIconLight as ShopLockIconLightSharp, ShopLockIconRegular as ShopLockIconRegularSharp, ShopLockIconSolid as ShopLockIconSolidSharp, ShopLockIconThin as ShopLockIconThinSharp } from "../static/sharp/s.js";
import { ShopLockIconLight as ShopLockIconLightSharpDuotone, ShopLockIconRegular as ShopLockIconRegularSharpDuotone, ShopLockIconSolid as ShopLockIconSolidSharpDuotone, ShopLockIconThin as ShopLockIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShopLockIconLightClassic,
    "regular": ShopLockIconRegularClassic,
    "solid": ShopLockIconSolidClassic,
    "thin": ShopLockIconThinClassic,
  },
  "duotone": {
    "default": ShopLockIconDefaultDuotone,
    "light": ShopLockIconLightDuotone,
    "regular": ShopLockIconRegularDuotone,
    "thin": ShopLockIconThinDuotone,
  },
  "sharp": {
    "light": ShopLockIconLightSharp,
    "regular": ShopLockIconRegularSharp,
    "solid": ShopLockIconSolidSharp,
    "thin": ShopLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShopLockIconLightSharpDuotone,
    "regular": ShopLockIconRegularSharpDuotone,
    "solid": ShopLockIconSolidSharpDuotone,
    "thin": ShopLockIconThinSharpDuotone,
  },
};

export const ShopLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
