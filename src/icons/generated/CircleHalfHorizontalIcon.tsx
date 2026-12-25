import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleHalfHorizontalIconLight as CircleHalfHorizontalIconLightClassic, CircleHalfHorizontalIconRegular as CircleHalfHorizontalIconRegularClassic, CircleHalfHorizontalIconSolid as CircleHalfHorizontalIconSolidClassic, CircleHalfHorizontalIconThin as CircleHalfHorizontalIconThinClassic } from "../static/classic/c.js";
import { CircleHalfHorizontalIconDefault as CircleHalfHorizontalIconDefaultDuotone, CircleHalfHorizontalIconLight as CircleHalfHorizontalIconLightDuotone, CircleHalfHorizontalIconRegular as CircleHalfHorizontalIconRegularDuotone, CircleHalfHorizontalIconThin as CircleHalfHorizontalIconThinDuotone } from "../static/duotone/c.js";
import { CircleHalfHorizontalIconLight as CircleHalfHorizontalIconLightSharp, CircleHalfHorizontalIconRegular as CircleHalfHorizontalIconRegularSharp, CircleHalfHorizontalIconSolid as CircleHalfHorizontalIconSolidSharp, CircleHalfHorizontalIconThin as CircleHalfHorizontalIconThinSharp } from "../static/sharp/c.js";
import { CircleHalfHorizontalIconLight as CircleHalfHorizontalIconLightSharpDuotone, CircleHalfHorizontalIconRegular as CircleHalfHorizontalIconRegularSharpDuotone, CircleHalfHorizontalIconSolid as CircleHalfHorizontalIconSolidSharpDuotone, CircleHalfHorizontalIconThin as CircleHalfHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleHalfHorizontalIconLightClassic,
    "regular": CircleHalfHorizontalIconRegularClassic,
    "solid": CircleHalfHorizontalIconSolidClassic,
    "thin": CircleHalfHorizontalIconThinClassic,
  },
  "duotone": {
    "default": CircleHalfHorizontalIconDefaultDuotone,
    "light": CircleHalfHorizontalIconLightDuotone,
    "regular": CircleHalfHorizontalIconRegularDuotone,
    "thin": CircleHalfHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": CircleHalfHorizontalIconLightSharp,
    "regular": CircleHalfHorizontalIconRegularSharp,
    "solid": CircleHalfHorizontalIconSolidSharp,
    "thin": CircleHalfHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleHalfHorizontalIconLightSharpDuotone,
    "regular": CircleHalfHorizontalIconRegularSharpDuotone,
    "solid": CircleHalfHorizontalIconSolidSharpDuotone,
    "thin": CircleHalfHorizontalIconThinSharpDuotone,
  },
};

export const CircleHalfHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
