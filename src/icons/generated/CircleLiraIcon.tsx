import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleLiraIconLight as CircleLiraIconLightClassic, CircleLiraIconRegular as CircleLiraIconRegularClassic, CircleLiraIconSolid as CircleLiraIconSolidClassic, CircleLiraIconThin as CircleLiraIconThinClassic } from "../static/classic/c.js";
import { CircleLiraIconDefault as CircleLiraIconDefaultDuotone, CircleLiraIconLight as CircleLiraIconLightDuotone, CircleLiraIconRegular as CircleLiraIconRegularDuotone, CircleLiraIconThin as CircleLiraIconThinDuotone } from "../static/duotone/c.js";
import { CircleLiraIconLight as CircleLiraIconLightSharp, CircleLiraIconRegular as CircleLiraIconRegularSharp, CircleLiraIconSolid as CircleLiraIconSolidSharp, CircleLiraIconThin as CircleLiraIconThinSharp } from "../static/sharp/c.js";
import { CircleLiraIconLight as CircleLiraIconLightSharpDuotone, CircleLiraIconRegular as CircleLiraIconRegularSharpDuotone, CircleLiraIconSolid as CircleLiraIconSolidSharpDuotone, CircleLiraIconThin as CircleLiraIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleLiraIconLightClassic,
    "regular": CircleLiraIconRegularClassic,
    "solid": CircleLiraIconSolidClassic,
    "thin": CircleLiraIconThinClassic,
  },
  "duotone": {
    "default": CircleLiraIconDefaultDuotone,
    "light": CircleLiraIconLightDuotone,
    "regular": CircleLiraIconRegularDuotone,
    "thin": CircleLiraIconThinDuotone,
  },
  "sharp": {
    "light": CircleLiraIconLightSharp,
    "regular": CircleLiraIconRegularSharp,
    "solid": CircleLiraIconSolidSharp,
    "thin": CircleLiraIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleLiraIconLightSharpDuotone,
    "regular": CircleLiraIconRegularSharpDuotone,
    "solid": CircleLiraIconSolidSharpDuotone,
    "thin": CircleLiraIconThinSharpDuotone,
  },
};

export const CircleLiraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
