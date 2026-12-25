import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleLIconLight as CircleLIconLightClassic, CircleLIconRegular as CircleLIconRegularClassic, CircleLIconSolid as CircleLIconSolidClassic, CircleLIconThin as CircleLIconThinClassic } from "../static/classic/c.js";
import { CircleLIconDefault as CircleLIconDefaultDuotone, CircleLIconLight as CircleLIconLightDuotone, CircleLIconRegular as CircleLIconRegularDuotone, CircleLIconThin as CircleLIconThinDuotone } from "../static/duotone/c.js";
import { CircleLIconLight as CircleLIconLightSharp, CircleLIconRegular as CircleLIconRegularSharp, CircleLIconSolid as CircleLIconSolidSharp, CircleLIconThin as CircleLIconThinSharp } from "../static/sharp/c.js";
import { CircleLIconLight as CircleLIconLightSharpDuotone, CircleLIconRegular as CircleLIconRegularSharpDuotone, CircleLIconSolid as CircleLIconSolidSharpDuotone, CircleLIconThin as CircleLIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleLIconLightClassic,
    "regular": CircleLIconRegularClassic,
    "solid": CircleLIconSolidClassic,
    "thin": CircleLIconThinClassic,
  },
  "duotone": {
    "default": CircleLIconDefaultDuotone,
    "light": CircleLIconLightDuotone,
    "regular": CircleLIconRegularDuotone,
    "thin": CircleLIconThinDuotone,
  },
  "sharp": {
    "light": CircleLIconLightSharp,
    "regular": CircleLIconRegularSharp,
    "solid": CircleLIconSolidSharp,
    "thin": CircleLIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleLIconLightSharpDuotone,
    "regular": CircleLIconRegularSharpDuotone,
    "solid": CircleLIconSolidSharpDuotone,
    "thin": CircleLIconThinSharpDuotone,
  },
};

export const CircleLIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
