import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleMinusIconLight as CircleMinusIconLightClassic, CircleMinusIconRegular as CircleMinusIconRegularClassic, CircleMinusIconSolid as CircleMinusIconSolidClassic, CircleMinusIconThin as CircleMinusIconThinClassic } from "../static/classic/c.js";
import { CircleMinusIconDefault as CircleMinusIconDefaultDuotone, CircleMinusIconLight as CircleMinusIconLightDuotone, CircleMinusIconRegular as CircleMinusIconRegularDuotone, CircleMinusIconThin as CircleMinusIconThinDuotone } from "../static/duotone/c.js";
import { CircleMinusIconLight as CircleMinusIconLightSharp, CircleMinusIconRegular as CircleMinusIconRegularSharp, CircleMinusIconSolid as CircleMinusIconSolidSharp, CircleMinusIconThin as CircleMinusIconThinSharp } from "../static/sharp/c.js";
import { CircleMinusIconLight as CircleMinusIconLightSharpDuotone, CircleMinusIconRegular as CircleMinusIconRegularSharpDuotone, CircleMinusIconSolid as CircleMinusIconSolidSharpDuotone, CircleMinusIconThin as CircleMinusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleMinusIconLightClassic,
    "regular": CircleMinusIconRegularClassic,
    "solid": CircleMinusIconSolidClassic,
    "thin": CircleMinusIconThinClassic,
  },
  "duotone": {
    "default": CircleMinusIconDefaultDuotone,
    "light": CircleMinusIconLightDuotone,
    "regular": CircleMinusIconRegularDuotone,
    "thin": CircleMinusIconThinDuotone,
  },
  "sharp": {
    "light": CircleMinusIconLightSharp,
    "regular": CircleMinusIconRegularSharp,
    "solid": CircleMinusIconSolidSharp,
    "thin": CircleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleMinusIconLightSharpDuotone,
    "regular": CircleMinusIconRegularSharpDuotone,
    "solid": CircleMinusIconSolidSharpDuotone,
    "thin": CircleMinusIconThinSharpDuotone,
  },
};

export const CircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
