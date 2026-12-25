import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePolishZlotyIconLight as CirclePolishZlotyIconLightClassic, CirclePolishZlotyIconRegular as CirclePolishZlotyIconRegularClassic, CirclePolishZlotyIconSolid as CirclePolishZlotyIconSolidClassic, CirclePolishZlotyIconThin as CirclePolishZlotyIconThinClassic } from "../static/classic/c.js";
import { CirclePolishZlotyIconDefault as CirclePolishZlotyIconDefaultDuotone, CirclePolishZlotyIconLight as CirclePolishZlotyIconLightDuotone, CirclePolishZlotyIconRegular as CirclePolishZlotyIconRegularDuotone, CirclePolishZlotyIconThin as CirclePolishZlotyIconThinDuotone } from "../static/duotone/c.js";
import { CirclePolishZlotyIconLight as CirclePolishZlotyIconLightSharp, CirclePolishZlotyIconRegular as CirclePolishZlotyIconRegularSharp, CirclePolishZlotyIconSolid as CirclePolishZlotyIconSolidSharp, CirclePolishZlotyIconThin as CirclePolishZlotyIconThinSharp } from "../static/sharp/c.js";
import { CirclePolishZlotyIconLight as CirclePolishZlotyIconLightSharpDuotone, CirclePolishZlotyIconRegular as CirclePolishZlotyIconRegularSharpDuotone, CirclePolishZlotyIconSolid as CirclePolishZlotyIconSolidSharpDuotone, CirclePolishZlotyIconThin as CirclePolishZlotyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePolishZlotyIconLightClassic,
    "regular": CirclePolishZlotyIconRegularClassic,
    "solid": CirclePolishZlotyIconSolidClassic,
    "thin": CirclePolishZlotyIconThinClassic,
  },
  "duotone": {
    "default": CirclePolishZlotyIconDefaultDuotone,
    "light": CirclePolishZlotyIconLightDuotone,
    "regular": CirclePolishZlotyIconRegularDuotone,
    "thin": CirclePolishZlotyIconThinDuotone,
  },
  "sharp": {
    "light": CirclePolishZlotyIconLightSharp,
    "regular": CirclePolishZlotyIconRegularSharp,
    "solid": CirclePolishZlotyIconSolidSharp,
    "thin": CirclePolishZlotyIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePolishZlotyIconLightSharpDuotone,
    "regular": CirclePolishZlotyIconRegularSharpDuotone,
    "solid": CirclePolishZlotyIconSolidSharpDuotone,
    "thin": CirclePolishZlotyIconThinSharpDuotone,
  },
};

export const CirclePolishZlotyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
