import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarProgressHalfIconLight as BarProgressHalfIconLightClassic, BarProgressHalfIconRegular as BarProgressHalfIconRegularClassic, BarProgressHalfIconSolid as BarProgressHalfIconSolidClassic, BarProgressHalfIconThin as BarProgressHalfIconThinClassic } from "../static/classic/b.js";
import { BarProgressHalfIconDefault as BarProgressHalfIconDefaultDuotone, BarProgressHalfIconLight as BarProgressHalfIconLightDuotone, BarProgressHalfIconRegular as BarProgressHalfIconRegularDuotone, BarProgressHalfIconThin as BarProgressHalfIconThinDuotone } from "../static/duotone/b.js";
import { BarProgressHalfIconLight as BarProgressHalfIconLightSharp, BarProgressHalfIconRegular as BarProgressHalfIconRegularSharp, BarProgressHalfIconSolid as BarProgressHalfIconSolidSharp, BarProgressHalfIconThin as BarProgressHalfIconThinSharp } from "../static/sharp/b.js";
import { BarProgressHalfIconLight as BarProgressHalfIconLightSharpDuotone, BarProgressHalfIconRegular as BarProgressHalfIconRegularSharpDuotone, BarProgressHalfIconSolid as BarProgressHalfIconSolidSharpDuotone, BarProgressHalfIconThin as BarProgressHalfIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BarProgressHalfIconLightClassic,
    "regular": BarProgressHalfIconRegularClassic,
    "solid": BarProgressHalfIconSolidClassic,
    "thin": BarProgressHalfIconThinClassic,
  },
  "duotone": {
    "default": BarProgressHalfIconDefaultDuotone,
    "light": BarProgressHalfIconLightDuotone,
    "regular": BarProgressHalfIconRegularDuotone,
    "thin": BarProgressHalfIconThinDuotone,
  },
  "sharp": {
    "light": BarProgressHalfIconLightSharp,
    "regular": BarProgressHalfIconRegularSharp,
    "solid": BarProgressHalfIconSolidSharp,
    "thin": BarProgressHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarProgressHalfIconLightSharpDuotone,
    "regular": BarProgressHalfIconRegularSharpDuotone,
    "solid": BarProgressHalfIconSolidSharpDuotone,
    "thin": BarProgressHalfIconThinSharpDuotone,
  },
};

export const BarProgressHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
