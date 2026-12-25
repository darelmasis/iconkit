import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareRupeeIconLight as SquareRupeeIconLightClassic, SquareRupeeIconRegular as SquareRupeeIconRegularClassic, SquareRupeeIconSolid as SquareRupeeIconSolidClassic, SquareRupeeIconThin as SquareRupeeIconThinClassic } from "../static/classic/s.js";
import { SquareRupeeIconDefault as SquareRupeeIconDefaultDuotone, SquareRupeeIconLight as SquareRupeeIconLightDuotone, SquareRupeeIconRegular as SquareRupeeIconRegularDuotone, SquareRupeeIconThin as SquareRupeeIconThinDuotone } from "../static/duotone/s.js";
import { SquareRupeeIconLight as SquareRupeeIconLightSharp, SquareRupeeIconRegular as SquareRupeeIconRegularSharp, SquareRupeeIconSolid as SquareRupeeIconSolidSharp, SquareRupeeIconThin as SquareRupeeIconThinSharp } from "../static/sharp/s.js";
import { SquareRupeeIconLight as SquareRupeeIconLightSharpDuotone, SquareRupeeIconRegular as SquareRupeeIconRegularSharpDuotone, SquareRupeeIconSolid as SquareRupeeIconSolidSharpDuotone, SquareRupeeIconThin as SquareRupeeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareRupeeIconLightClassic,
    "regular": SquareRupeeIconRegularClassic,
    "solid": SquareRupeeIconSolidClassic,
    "thin": SquareRupeeIconThinClassic,
  },
  "duotone": {
    "default": SquareRupeeIconDefaultDuotone,
    "light": SquareRupeeIconLightDuotone,
    "regular": SquareRupeeIconRegularDuotone,
    "thin": SquareRupeeIconThinDuotone,
  },
  "sharp": {
    "light": SquareRupeeIconLightSharp,
    "regular": SquareRupeeIconRegularSharp,
    "solid": SquareRupeeIconSolidSharp,
    "thin": SquareRupeeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareRupeeIconLightSharpDuotone,
    "regular": SquareRupeeIconRegularSharpDuotone,
    "solid": SquareRupeeIconSolidSharpDuotone,
    "thin": SquareRupeeIconThinSharpDuotone,
  },
};

export const SquareRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
