import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CroissantIconLight as CroissantIconLightClassic, CroissantIconRegular as CroissantIconRegularClassic, CroissantIconSolid as CroissantIconSolidClassic, CroissantIconThin as CroissantIconThinClassic } from "../static/classic/c.js";
import { CroissantIconDefault as CroissantIconDefaultDuotone, CroissantIconLight as CroissantIconLightDuotone, CroissantIconRegular as CroissantIconRegularDuotone, CroissantIconThin as CroissantIconThinDuotone } from "../static/duotone/c.js";
import { CroissantIconLight as CroissantIconLightSharp, CroissantIconRegular as CroissantIconRegularSharp, CroissantIconSolid as CroissantIconSolidSharp, CroissantIconThin as CroissantIconThinSharp } from "../static/sharp/c.js";
import { CroissantIconLight as CroissantIconLightSharpDuotone, CroissantIconRegular as CroissantIconRegularSharpDuotone, CroissantIconSolid as CroissantIconSolidSharpDuotone, CroissantIconThin as CroissantIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CroissantIconLightClassic,
    "regular": CroissantIconRegularClassic,
    "solid": CroissantIconSolidClassic,
    "thin": CroissantIconThinClassic,
  },
  "duotone": {
    "default": CroissantIconDefaultDuotone,
    "light": CroissantIconLightDuotone,
    "regular": CroissantIconRegularDuotone,
    "thin": CroissantIconThinDuotone,
  },
  "sharp": {
    "light": CroissantIconLightSharp,
    "regular": CroissantIconRegularSharp,
    "solid": CroissantIconSolidSharp,
    "thin": CroissantIconThinSharp,
  },
  "sharp-duotone": {
    "light": CroissantIconLightSharpDuotone,
    "regular": CroissantIconRegularSharpDuotone,
    "solid": CroissantIconSolidSharpDuotone,
    "thin": CroissantIconThinSharpDuotone,
  },
};

export const CroissantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
