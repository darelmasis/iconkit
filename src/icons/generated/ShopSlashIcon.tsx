import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShopSlashIconLight as ShopSlashIconLightClassic, ShopSlashIconRegular as ShopSlashIconRegularClassic, ShopSlashIconSolid as ShopSlashIconSolidClassic, ShopSlashIconThin as ShopSlashIconThinClassic } from "../static/classic/s.js";
import { ShopSlashIconDefault as ShopSlashIconDefaultDuotone, ShopSlashIconLight as ShopSlashIconLightDuotone, ShopSlashIconRegular as ShopSlashIconRegularDuotone, ShopSlashIconThin as ShopSlashIconThinDuotone } from "../static/duotone/s.js";
import { ShopSlashIconLight as ShopSlashIconLightSharp, ShopSlashIconRegular as ShopSlashIconRegularSharp, ShopSlashIconSolid as ShopSlashIconSolidSharp, ShopSlashIconThin as ShopSlashIconThinSharp } from "../static/sharp/s.js";
import { ShopSlashIconLight as ShopSlashIconLightSharpDuotone, ShopSlashIconRegular as ShopSlashIconRegularSharpDuotone, ShopSlashIconSolid as ShopSlashIconSolidSharpDuotone, ShopSlashIconThin as ShopSlashIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShopSlashIconLightClassic,
    "regular": ShopSlashIconRegularClassic,
    "solid": ShopSlashIconSolidClassic,
    "thin": ShopSlashIconThinClassic,
  },
  "duotone": {
    "default": ShopSlashIconDefaultDuotone,
    "light": ShopSlashIconLightDuotone,
    "regular": ShopSlashIconRegularDuotone,
    "thin": ShopSlashIconThinDuotone,
  },
  "sharp": {
    "light": ShopSlashIconLightSharp,
    "regular": ShopSlashIconRegularSharp,
    "solid": ShopSlashIconSolidSharp,
    "thin": ShopSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShopSlashIconLightSharpDuotone,
    "regular": ShopSlashIconRegularSharpDuotone,
    "solid": ShopSlashIconSolidSharpDuotone,
    "thin": ShopSlashIconThinSharpDuotone,
  },
};

export const ShopSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
