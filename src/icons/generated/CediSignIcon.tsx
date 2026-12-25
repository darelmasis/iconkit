import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CediSignIconLight as CediSignIconLightClassic, CediSignIconRegular as CediSignIconRegularClassic, CediSignIconSolid as CediSignIconSolidClassic, CediSignIconThin as CediSignIconThinClassic } from "../static/classic/c.js";
import { CediSignIconDefault as CediSignIconDefaultDuotone, CediSignIconLight as CediSignIconLightDuotone, CediSignIconRegular as CediSignIconRegularDuotone, CediSignIconThin as CediSignIconThinDuotone } from "../static/duotone/c.js";
import { CediSignIconLight as CediSignIconLightSharp, CediSignIconRegular as CediSignIconRegularSharp, CediSignIconSolid as CediSignIconSolidSharp, CediSignIconThin as CediSignIconThinSharp } from "../static/sharp/c.js";
import { CediSignIconLight as CediSignIconLightSharpDuotone, CediSignIconRegular as CediSignIconRegularSharpDuotone, CediSignIconSolid as CediSignIconSolidSharpDuotone, CediSignIconThin as CediSignIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CediSignIconLightClassic,
    "regular": CediSignIconRegularClassic,
    "solid": CediSignIconSolidClassic,
    "thin": CediSignIconThinClassic,
  },
  "duotone": {
    "default": CediSignIconDefaultDuotone,
    "light": CediSignIconLightDuotone,
    "regular": CediSignIconRegularDuotone,
    "thin": CediSignIconThinDuotone,
  },
  "sharp": {
    "light": CediSignIconLightSharp,
    "regular": CediSignIconRegularSharp,
    "solid": CediSignIconSolidSharp,
    "thin": CediSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": CediSignIconLightSharpDuotone,
    "regular": CediSignIconRegularSharpDuotone,
    "solid": CediSignIconSolidSharpDuotone,
    "thin": CediSignIconThinSharpDuotone,
  },
};

export const CediSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
