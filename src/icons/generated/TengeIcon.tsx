import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TengeIconLight as TengeIconLightClassic, TengeIconRegular as TengeIconRegularClassic, TengeIconSolid as TengeIconSolidClassic, TengeIconThin as TengeIconThinClassic } from "../static/classic/t.js";
import { TengeIconDefault as TengeIconDefaultDuotone, TengeIconLight as TengeIconLightDuotone, TengeIconRegular as TengeIconRegularDuotone, TengeIconThin as TengeIconThinDuotone } from "../static/duotone/t.js";
import { TengeIconLight as TengeIconLightSharp, TengeIconRegular as TengeIconRegularSharp, TengeIconSolid as TengeIconSolidSharp, TengeIconThin as TengeIconThinSharp } from "../static/sharp/t.js";
import { TengeIconLight as TengeIconLightSharpDuotone, TengeIconRegular as TengeIconRegularSharpDuotone, TengeIconSolid as TengeIconSolidSharpDuotone, TengeIconThin as TengeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TengeIconLightClassic,
    "regular": TengeIconRegularClassic,
    "solid": TengeIconSolidClassic,
    "thin": TengeIconThinClassic,
  },
  "duotone": {
    "default": TengeIconDefaultDuotone,
    "light": TengeIconLightDuotone,
    "regular": TengeIconRegularDuotone,
    "thin": TengeIconThinDuotone,
  },
  "sharp": {
    "light": TengeIconLightSharp,
    "regular": TengeIconRegularSharp,
    "solid": TengeIconSolidSharp,
    "thin": TengeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TengeIconLightSharpDuotone,
    "regular": TengeIconRegularSharpDuotone,
    "solid": TengeIconSolidSharpDuotone,
    "thin": TengeIconThinSharpDuotone,
  },
};

export const TengeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
