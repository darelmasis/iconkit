import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AustralianDollarSignIconLight as AustralianDollarSignIconLightClassic, AustralianDollarSignIconRegular as AustralianDollarSignIconRegularClassic, AustralianDollarSignIconSolid as AustralianDollarSignIconSolidClassic, AustralianDollarSignIconThin as AustralianDollarSignIconThinClassic } from "../static/classic/a.js";
import { AustralianDollarSignIconDefault as AustralianDollarSignIconDefaultDuotone, AustralianDollarSignIconLight as AustralianDollarSignIconLightDuotone, AustralianDollarSignIconRegular as AustralianDollarSignIconRegularDuotone, AustralianDollarSignIconThin as AustralianDollarSignIconThinDuotone } from "../static/duotone/a.js";
import { AustralianDollarSignIconLight as AustralianDollarSignIconLightSharp, AustralianDollarSignIconRegular as AustralianDollarSignIconRegularSharp, AustralianDollarSignIconSolid as AustralianDollarSignIconSolidSharp, AustralianDollarSignIconThin as AustralianDollarSignIconThinSharp } from "../static/sharp/a.js";
import { AustralianDollarSignIconLight as AustralianDollarSignIconLightSharpDuotone, AustralianDollarSignIconRegular as AustralianDollarSignIconRegularSharpDuotone, AustralianDollarSignIconSolid as AustralianDollarSignIconSolidSharpDuotone, AustralianDollarSignIconThin as AustralianDollarSignIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AustralianDollarSignIconLightClassic,
    "regular": AustralianDollarSignIconRegularClassic,
    "solid": AustralianDollarSignIconSolidClassic,
    "thin": AustralianDollarSignIconThinClassic,
  },
  "duotone": {
    "default": AustralianDollarSignIconDefaultDuotone,
    "light": AustralianDollarSignIconLightDuotone,
    "regular": AustralianDollarSignIconRegularDuotone,
    "thin": AustralianDollarSignIconThinDuotone,
  },
  "sharp": {
    "light": AustralianDollarSignIconLightSharp,
    "regular": AustralianDollarSignIconRegularSharp,
    "solid": AustralianDollarSignIconSolidSharp,
    "thin": AustralianDollarSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": AustralianDollarSignIconLightSharpDuotone,
    "regular": AustralianDollarSignIconRegularSharpDuotone,
    "solid": AustralianDollarSignIconSolidSharpDuotone,
    "thin": AustralianDollarSignIconThinSharpDuotone,
  },
};

export const AustralianDollarSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
