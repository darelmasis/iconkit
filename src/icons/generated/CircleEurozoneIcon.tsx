import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleEurozoneIconLight as CircleEurozoneIconLightClassic, CircleEurozoneIconRegular as CircleEurozoneIconRegularClassic, CircleEurozoneIconSolid as CircleEurozoneIconSolidClassic, CircleEurozoneIconThin as CircleEurozoneIconThinClassic } from "../static/classic/c.js";
import { CircleEurozoneIconDefault as CircleEurozoneIconDefaultDuotone, CircleEurozoneIconLight as CircleEurozoneIconLightDuotone, CircleEurozoneIconRegular as CircleEurozoneIconRegularDuotone, CircleEurozoneIconThin as CircleEurozoneIconThinDuotone } from "../static/duotone/c.js";
import { CircleEurozoneIconLight as CircleEurozoneIconLightSharp, CircleEurozoneIconRegular as CircleEurozoneIconRegularSharp, CircleEurozoneIconSolid as CircleEurozoneIconSolidSharp, CircleEurozoneIconThin as CircleEurozoneIconThinSharp } from "../static/sharp/c.js";
import { CircleEurozoneIconLight as CircleEurozoneIconLightSharpDuotone, CircleEurozoneIconRegular as CircleEurozoneIconRegularSharpDuotone, CircleEurozoneIconSolid as CircleEurozoneIconSolidSharpDuotone, CircleEurozoneIconThin as CircleEurozoneIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleEurozoneIconLightClassic,
    "regular": CircleEurozoneIconRegularClassic,
    "solid": CircleEurozoneIconSolidClassic,
    "thin": CircleEurozoneIconThinClassic,
  },
  "duotone": {
    "default": CircleEurozoneIconDefaultDuotone,
    "light": CircleEurozoneIconLightDuotone,
    "regular": CircleEurozoneIconRegularDuotone,
    "thin": CircleEurozoneIconThinDuotone,
  },
  "sharp": {
    "light": CircleEurozoneIconLightSharp,
    "regular": CircleEurozoneIconRegularSharp,
    "solid": CircleEurozoneIconSolidSharp,
    "thin": CircleEurozoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleEurozoneIconLightSharpDuotone,
    "regular": CircleEurozoneIconRegularSharpDuotone,
    "solid": CircleEurozoneIconSolidSharpDuotone,
    "thin": CircleEurozoneIconThinSharpDuotone,
  },
};

export const CircleEurozoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
