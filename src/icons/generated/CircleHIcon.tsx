import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleHIconLight as CircleHIconLightClassic, CircleHIconRegular as CircleHIconRegularClassic, CircleHIconSolid as CircleHIconSolidClassic, CircleHIconThin as CircleHIconThinClassic } from "../static/classic/c.js";
import { CircleHIconDefault as CircleHIconDefaultDuotone, CircleHIconLight as CircleHIconLightDuotone, CircleHIconRegular as CircleHIconRegularDuotone, CircleHIconThin as CircleHIconThinDuotone } from "../static/duotone/c.js";
import { CircleHIconLight as CircleHIconLightSharp, CircleHIconRegular as CircleHIconRegularSharp, CircleHIconSolid as CircleHIconSolidSharp, CircleHIconThin as CircleHIconThinSharp } from "../static/sharp/c.js";
import { CircleHIconLight as CircleHIconLightSharpDuotone, CircleHIconRegular as CircleHIconRegularSharpDuotone, CircleHIconSolid as CircleHIconSolidSharpDuotone, CircleHIconThin as CircleHIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleHIconLightClassic,
    "regular": CircleHIconRegularClassic,
    "solid": CircleHIconSolidClassic,
    "thin": CircleHIconThinClassic,
  },
  "duotone": {
    "default": CircleHIconDefaultDuotone,
    "light": CircleHIconLightDuotone,
    "regular": CircleHIconRegularDuotone,
    "thin": CircleHIconThinDuotone,
  },
  "sharp": {
    "light": CircleHIconLightSharp,
    "regular": CircleHIconRegularSharp,
    "solid": CircleHIconSolidSharp,
    "thin": CircleHIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleHIconLightSharpDuotone,
    "regular": CircleHIconRegularSharpDuotone,
    "solid": CircleHIconSolidSharpDuotone,
    "thin": CircleHIconThinSharpDuotone,
  },
};

export const CircleHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
