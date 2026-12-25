import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignaporeDollarSignIconLight as SignaporeDollarSignIconLightClassic, SignaporeDollarSignIconRegular as SignaporeDollarSignIconRegularClassic, SignaporeDollarSignIconSolid as SignaporeDollarSignIconSolidClassic, SignaporeDollarSignIconThin as SignaporeDollarSignIconThinClassic } from "../static/classic/s.js";
import { SignaporeDollarSignIconDefault as SignaporeDollarSignIconDefaultDuotone, SignaporeDollarSignIconLight as SignaporeDollarSignIconLightDuotone, SignaporeDollarSignIconRegular as SignaporeDollarSignIconRegularDuotone, SignaporeDollarSignIconThin as SignaporeDollarSignIconThinDuotone } from "../static/duotone/s.js";
import { SignaporeDollarSignIconLight as SignaporeDollarSignIconLightSharp, SignaporeDollarSignIconRegular as SignaporeDollarSignIconRegularSharp, SignaporeDollarSignIconSolid as SignaporeDollarSignIconSolidSharp, SignaporeDollarSignIconThin as SignaporeDollarSignIconThinSharp } from "../static/sharp/s.js";
import { SignaporeDollarSignIconLight as SignaporeDollarSignIconLightSharpDuotone, SignaporeDollarSignIconRegular as SignaporeDollarSignIconRegularSharpDuotone, SignaporeDollarSignIconSolid as SignaporeDollarSignIconSolidSharpDuotone, SignaporeDollarSignIconThin as SignaporeDollarSignIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignaporeDollarSignIconLightClassic,
    "regular": SignaporeDollarSignIconRegularClassic,
    "solid": SignaporeDollarSignIconSolidClassic,
    "thin": SignaporeDollarSignIconThinClassic,
  },
  "duotone": {
    "default": SignaporeDollarSignIconDefaultDuotone,
    "light": SignaporeDollarSignIconLightDuotone,
    "regular": SignaporeDollarSignIconRegularDuotone,
    "thin": SignaporeDollarSignIconThinDuotone,
  },
  "sharp": {
    "light": SignaporeDollarSignIconLightSharp,
    "regular": SignaporeDollarSignIconRegularSharp,
    "solid": SignaporeDollarSignIconSolidSharp,
    "thin": SignaporeDollarSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignaporeDollarSignIconLightSharpDuotone,
    "regular": SignaporeDollarSignIconRegularSharpDuotone,
    "solid": SignaporeDollarSignIconSolidSharpDuotone,
    "thin": SignaporeDollarSignIconThinSharpDuotone,
  },
};

export const SignaporeDollarSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
