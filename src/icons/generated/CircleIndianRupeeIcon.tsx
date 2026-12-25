import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleIndianRupeeIconLight as CircleIndianRupeeIconLightClassic, CircleIndianRupeeIconRegular as CircleIndianRupeeIconRegularClassic, CircleIndianRupeeIconSolid as CircleIndianRupeeIconSolidClassic, CircleIndianRupeeIconThin as CircleIndianRupeeIconThinClassic } from "../static/classic/c.js";
import { CircleIndianRupeeIconDefault as CircleIndianRupeeIconDefaultDuotone, CircleIndianRupeeIconLight as CircleIndianRupeeIconLightDuotone, CircleIndianRupeeIconRegular as CircleIndianRupeeIconRegularDuotone, CircleIndianRupeeIconThin as CircleIndianRupeeIconThinDuotone } from "../static/duotone/c.js";
import { CircleIndianRupeeIconLight as CircleIndianRupeeIconLightSharp, CircleIndianRupeeIconRegular as CircleIndianRupeeIconRegularSharp, CircleIndianRupeeIconSolid as CircleIndianRupeeIconSolidSharp, CircleIndianRupeeIconThin as CircleIndianRupeeIconThinSharp } from "../static/sharp/c.js";
import { CircleIndianRupeeIconLight as CircleIndianRupeeIconLightSharpDuotone, CircleIndianRupeeIconRegular as CircleIndianRupeeIconRegularSharpDuotone, CircleIndianRupeeIconSolid as CircleIndianRupeeIconSolidSharpDuotone, CircleIndianRupeeIconThin as CircleIndianRupeeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleIndianRupeeIconLightClassic,
    "regular": CircleIndianRupeeIconRegularClassic,
    "solid": CircleIndianRupeeIconSolidClassic,
    "thin": CircleIndianRupeeIconThinClassic,
  },
  "duotone": {
    "default": CircleIndianRupeeIconDefaultDuotone,
    "light": CircleIndianRupeeIconLightDuotone,
    "regular": CircleIndianRupeeIconRegularDuotone,
    "thin": CircleIndianRupeeIconThinDuotone,
  },
  "sharp": {
    "light": CircleIndianRupeeIconLightSharp,
    "regular": CircleIndianRupeeIconRegularSharp,
    "solid": CircleIndianRupeeIconSolidSharp,
    "thin": CircleIndianRupeeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleIndianRupeeIconLightSharpDuotone,
    "regular": CircleIndianRupeeIconRegularSharpDuotone,
    "solid": CircleIndianRupeeIconSolidSharpDuotone,
    "thin": CircleIndianRupeeIconThinSharpDuotone,
  },
};

export const CircleIndianRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
