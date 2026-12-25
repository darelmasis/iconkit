import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserCircleMinusIconLight as CircleUserCircleMinusIconLightClassic, CircleUserCircleMinusIconRegular as CircleUserCircleMinusIconRegularClassic, CircleUserCircleMinusIconSolid as CircleUserCircleMinusIconSolidClassic, CircleUserCircleMinusIconThin as CircleUserCircleMinusIconThinClassic } from "../static/classic/c.js";
import { CircleUserCircleMinusIconDefault as CircleUserCircleMinusIconDefaultDuotone, CircleUserCircleMinusIconLight as CircleUserCircleMinusIconLightDuotone, CircleUserCircleMinusIconRegular as CircleUserCircleMinusIconRegularDuotone, CircleUserCircleMinusIconThin as CircleUserCircleMinusIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserCircleMinusIconLight as CircleUserCircleMinusIconLightSharp, CircleUserCircleMinusIconRegular as CircleUserCircleMinusIconRegularSharp, CircleUserCircleMinusIconSolid as CircleUserCircleMinusIconSolidSharp, CircleUserCircleMinusIconThin as CircleUserCircleMinusIconThinSharp } from "../static/sharp/c.js";
import { CircleUserCircleMinusIconLight as CircleUserCircleMinusIconLightSharpDuotone, CircleUserCircleMinusIconRegular as CircleUserCircleMinusIconRegularSharpDuotone, CircleUserCircleMinusIconSolid as CircleUserCircleMinusIconSolidSharpDuotone, CircleUserCircleMinusIconThin as CircleUserCircleMinusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUserCircleMinusIconLightClassic,
    "regular": CircleUserCircleMinusIconRegularClassic,
    "solid": CircleUserCircleMinusIconSolidClassic,
    "thin": CircleUserCircleMinusIconThinClassic,
  },
  "duotone": {
    "default": CircleUserCircleMinusIconDefaultDuotone,
    "light": CircleUserCircleMinusIconLightDuotone,
    "regular": CircleUserCircleMinusIconRegularDuotone,
    "thin": CircleUserCircleMinusIconThinDuotone,
  },
  "sharp": {
    "light": CircleUserCircleMinusIconLightSharp,
    "regular": CircleUserCircleMinusIconRegularSharp,
    "solid": CircleUserCircleMinusIconSolidSharp,
    "thin": CircleUserCircleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserCircleMinusIconLightSharpDuotone,
    "regular": CircleUserCircleMinusIconRegularSharpDuotone,
    "solid": CircleUserCircleMinusIconSolidSharpDuotone,
    "thin": CircleUserCircleMinusIconThinSharpDuotone,
  },
};

export const CircleUserCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
