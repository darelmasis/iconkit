import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CabIconLight as CabIconLightClassic, CabIconRegular as CabIconRegularClassic, CabIconSolid as CabIconSolidClassic, CabIconThin as CabIconThinClassic } from "../static/classic/c.js";
import { CabIconDefault as CabIconDefaultDuotone, CabIconLight as CabIconLightDuotone, CabIconRegular as CabIconRegularDuotone, CabIconThin as CabIconThinDuotone } from "../static/duotone/c.js";
import { CabIconLight as CabIconLightSharp, CabIconRegular as CabIconRegularSharp, CabIconSolid as CabIconSolidSharp, CabIconThin as CabIconThinSharp } from "../static/sharp/c.js";
import { CabIconLight as CabIconLightSharpDuotone, CabIconRegular as CabIconRegularSharpDuotone, CabIconSolid as CabIconSolidSharpDuotone, CabIconThin as CabIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CabIconLightClassic,
    "regular": CabIconRegularClassic,
    "solid": CabIconSolidClassic,
    "thin": CabIconThinClassic,
  },
  "duotone": {
    "default": CabIconDefaultDuotone,
    "light": CabIconLightDuotone,
    "regular": CabIconRegularDuotone,
    "thin": CabIconThinDuotone,
  },
  "sharp": {
    "light": CabIconLightSharp,
    "regular": CabIconRegularSharp,
    "solid": CabIconSolidSharp,
    "thin": CabIconThinSharp,
  },
  "sharp-duotone": {
    "light": CabIconLightSharpDuotone,
    "regular": CabIconRegularSharpDuotone,
    "solid": CabIconSolidSharpDuotone,
    "thin": CabIconThinSharpDuotone,
  },
};

export const CabIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
