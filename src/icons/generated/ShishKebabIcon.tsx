import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShishKebabIconLight as ShishKebabIconLightClassic, ShishKebabIconRegular as ShishKebabIconRegularClassic, ShishKebabIconSolid as ShishKebabIconSolidClassic, ShishKebabIconThin as ShishKebabIconThinClassic } from "../static/classic/s.js";
import { ShishKebabIconDefault as ShishKebabIconDefaultDuotone, ShishKebabIconLight as ShishKebabIconLightDuotone, ShishKebabIconRegular as ShishKebabIconRegularDuotone, ShishKebabIconThin as ShishKebabIconThinDuotone } from "../static/duotone/s.js";
import { ShishKebabIconLight as ShishKebabIconLightSharp, ShishKebabIconRegular as ShishKebabIconRegularSharp, ShishKebabIconSolid as ShishKebabIconSolidSharp, ShishKebabIconThin as ShishKebabIconThinSharp } from "../static/sharp/s.js";
import { ShishKebabIconLight as ShishKebabIconLightSharpDuotone, ShishKebabIconRegular as ShishKebabIconRegularSharpDuotone, ShishKebabIconSolid as ShishKebabIconSolidSharpDuotone, ShishKebabIconThin as ShishKebabIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShishKebabIconLightClassic,
    "regular": ShishKebabIconRegularClassic,
    "solid": ShishKebabIconSolidClassic,
    "thin": ShishKebabIconThinClassic,
  },
  "duotone": {
    "default": ShishKebabIconDefaultDuotone,
    "light": ShishKebabIconLightDuotone,
    "regular": ShishKebabIconRegularDuotone,
    "thin": ShishKebabIconThinDuotone,
  },
  "sharp": {
    "light": ShishKebabIconLightSharp,
    "regular": ShishKebabIconRegularSharp,
    "solid": ShishKebabIconSolidSharp,
    "thin": ShishKebabIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShishKebabIconLightSharpDuotone,
    "regular": ShishKebabIconRegularSharpDuotone,
    "solid": ShishKebabIconSolidSharpDuotone,
    "thin": ShishKebabIconThinSharpDuotone,
  },
};

export const ShishKebabIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
