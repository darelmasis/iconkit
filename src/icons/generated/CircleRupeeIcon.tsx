import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleRupeeIconLight as CircleRupeeIconLightClassic, CircleRupeeIconRegular as CircleRupeeIconRegularClassic, CircleRupeeIconSolid as CircleRupeeIconSolidClassic, CircleRupeeIconThin as CircleRupeeIconThinClassic } from "../static/classic/c.js";
import { CircleRupeeIconDefault as CircleRupeeIconDefaultDuotone, CircleRupeeIconLight as CircleRupeeIconLightDuotone, CircleRupeeIconRegular as CircleRupeeIconRegularDuotone, CircleRupeeIconThin as CircleRupeeIconThinDuotone } from "../static/duotone/c.js";
import { CircleRupeeIconLight as CircleRupeeIconLightSharp, CircleRupeeIconRegular as CircleRupeeIconRegularSharp, CircleRupeeIconSolid as CircleRupeeIconSolidSharp, CircleRupeeIconThin as CircleRupeeIconThinSharp } from "../static/sharp/c.js";
import { CircleRupeeIconLight as CircleRupeeIconLightSharpDuotone, CircleRupeeIconRegular as CircleRupeeIconRegularSharpDuotone, CircleRupeeIconSolid as CircleRupeeIconSolidSharpDuotone, CircleRupeeIconThin as CircleRupeeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleRupeeIconLightClassic,
    "regular": CircleRupeeIconRegularClassic,
    "solid": CircleRupeeIconSolidClassic,
    "thin": CircleRupeeIconThinClassic,
  },
  "duotone": {
    "default": CircleRupeeIconDefaultDuotone,
    "light": CircleRupeeIconLightDuotone,
    "regular": CircleRupeeIconRegularDuotone,
    "thin": CircleRupeeIconThinDuotone,
  },
  "sharp": {
    "light": CircleRupeeIconLightSharp,
    "regular": CircleRupeeIconRegularSharp,
    "solid": CircleRupeeIconSolidSharp,
    "thin": CircleRupeeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleRupeeIconLightSharpDuotone,
    "regular": CircleRupeeIconRegularSharpDuotone,
    "solid": CircleRupeeIconSolidSharpDuotone,
    "thin": CircleRupeeIconThinSharpDuotone,
  },
};

export const CircleRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
