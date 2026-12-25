import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleAustralianDollarIconLight as CircleAustralianDollarIconLightClassic, CircleAustralianDollarIconRegular as CircleAustralianDollarIconRegularClassic, CircleAustralianDollarIconSolid as CircleAustralianDollarIconSolidClassic, CircleAustralianDollarIconThin as CircleAustralianDollarIconThinClassic } from "../static/classic/c.js";
import { CircleAustralianDollarIconDefault as CircleAustralianDollarIconDefaultDuotone, CircleAustralianDollarIconLight as CircleAustralianDollarIconLightDuotone, CircleAustralianDollarIconRegular as CircleAustralianDollarIconRegularDuotone, CircleAustralianDollarIconThin as CircleAustralianDollarIconThinDuotone } from "../static/duotone/c.js";
import { CircleAustralianDollarIconLight as CircleAustralianDollarIconLightSharp, CircleAustralianDollarIconRegular as CircleAustralianDollarIconRegularSharp, CircleAustralianDollarIconSolid as CircleAustralianDollarIconSolidSharp, CircleAustralianDollarIconThin as CircleAustralianDollarIconThinSharp } from "../static/sharp/c.js";
import { CircleAustralianDollarIconLight as CircleAustralianDollarIconLightSharpDuotone, CircleAustralianDollarIconRegular as CircleAustralianDollarIconRegularSharpDuotone, CircleAustralianDollarIconSolid as CircleAustralianDollarIconSolidSharpDuotone, CircleAustralianDollarIconThin as CircleAustralianDollarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleAustralianDollarIconLightClassic,
    "regular": CircleAustralianDollarIconRegularClassic,
    "solid": CircleAustralianDollarIconSolidClassic,
    "thin": CircleAustralianDollarIconThinClassic,
  },
  "duotone": {
    "default": CircleAustralianDollarIconDefaultDuotone,
    "light": CircleAustralianDollarIconLightDuotone,
    "regular": CircleAustralianDollarIconRegularDuotone,
    "thin": CircleAustralianDollarIconThinDuotone,
  },
  "sharp": {
    "light": CircleAustralianDollarIconLightSharp,
    "regular": CircleAustralianDollarIconRegularSharp,
    "solid": CircleAustralianDollarIconSolidSharp,
    "thin": CircleAustralianDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleAustralianDollarIconLightSharpDuotone,
    "regular": CircleAustralianDollarIconRegularSharpDuotone,
    "solid": CircleAustralianDollarIconSolidSharpDuotone,
    "thin": CircleAustralianDollarIconThinSharpDuotone,
  },
};

export const CircleAustralianDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
