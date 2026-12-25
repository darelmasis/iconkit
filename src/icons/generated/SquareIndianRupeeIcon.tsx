import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareIndianRupeeIconLight as SquareIndianRupeeIconLightClassic, SquareIndianRupeeIconRegular as SquareIndianRupeeIconRegularClassic, SquareIndianRupeeIconSolid as SquareIndianRupeeIconSolidClassic, SquareIndianRupeeIconThin as SquareIndianRupeeIconThinClassic } from "../static/classic/s.js";
import { SquareIndianRupeeIconDefault as SquareIndianRupeeIconDefaultDuotone, SquareIndianRupeeIconLight as SquareIndianRupeeIconLightDuotone, SquareIndianRupeeIconRegular as SquareIndianRupeeIconRegularDuotone, SquareIndianRupeeIconThin as SquareIndianRupeeIconThinDuotone } from "../static/duotone/s.js";
import { SquareIndianRupeeIconLight as SquareIndianRupeeIconLightSharp, SquareIndianRupeeIconRegular as SquareIndianRupeeIconRegularSharp, SquareIndianRupeeIconSolid as SquareIndianRupeeIconSolidSharp, SquareIndianRupeeIconThin as SquareIndianRupeeIconThinSharp } from "../static/sharp/s.js";
import { SquareIndianRupeeIconLight as SquareIndianRupeeIconLightSharpDuotone, SquareIndianRupeeIconRegular as SquareIndianRupeeIconRegularSharpDuotone, SquareIndianRupeeIconSolid as SquareIndianRupeeIconSolidSharpDuotone, SquareIndianRupeeIconThin as SquareIndianRupeeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareIndianRupeeIconLightClassic,
    "regular": SquareIndianRupeeIconRegularClassic,
    "solid": SquareIndianRupeeIconSolidClassic,
    "thin": SquareIndianRupeeIconThinClassic,
  },
  "duotone": {
    "default": SquareIndianRupeeIconDefaultDuotone,
    "light": SquareIndianRupeeIconLightDuotone,
    "regular": SquareIndianRupeeIconRegularDuotone,
    "thin": SquareIndianRupeeIconThinDuotone,
  },
  "sharp": {
    "light": SquareIndianRupeeIconLightSharp,
    "regular": SquareIndianRupeeIconRegularSharp,
    "solid": SquareIndianRupeeIconSolidSharp,
    "thin": SquareIndianRupeeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareIndianRupeeIconLightSharpDuotone,
    "regular": SquareIndianRupeeIconRegularSharpDuotone,
    "solid": SquareIndianRupeeIconSolidSharpDuotone,
    "thin": SquareIndianRupeeIconThinSharpDuotone,
  },
};

export const SquareIndianRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
