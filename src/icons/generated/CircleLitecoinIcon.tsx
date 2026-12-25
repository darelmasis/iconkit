import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleLitecoinIconLight as CircleLitecoinIconLightClassic, CircleLitecoinIconRegular as CircleLitecoinIconRegularClassic, CircleLitecoinIconSolid as CircleLitecoinIconSolidClassic, CircleLitecoinIconThin as CircleLitecoinIconThinClassic } from "../static/classic/c.js";
import { CircleLitecoinIconDefault as CircleLitecoinIconDefaultDuotone, CircleLitecoinIconLight as CircleLitecoinIconLightDuotone, CircleLitecoinIconRegular as CircleLitecoinIconRegularDuotone, CircleLitecoinIconThin as CircleLitecoinIconThinDuotone } from "../static/duotone/c.js";
import { CircleLitecoinIconLight as CircleLitecoinIconLightSharp, CircleLitecoinIconRegular as CircleLitecoinIconRegularSharp, CircleLitecoinIconSolid as CircleLitecoinIconSolidSharp, CircleLitecoinIconThin as CircleLitecoinIconThinSharp } from "../static/sharp/c.js";
import { CircleLitecoinIconLight as CircleLitecoinIconLightSharpDuotone, CircleLitecoinIconRegular as CircleLitecoinIconRegularSharpDuotone, CircleLitecoinIconSolid as CircleLitecoinIconSolidSharpDuotone, CircleLitecoinIconThin as CircleLitecoinIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleLitecoinIconLightClassic,
    "regular": CircleLitecoinIconRegularClassic,
    "solid": CircleLitecoinIconSolidClassic,
    "thin": CircleLitecoinIconThinClassic,
  },
  "duotone": {
    "default": CircleLitecoinIconDefaultDuotone,
    "light": CircleLitecoinIconLightDuotone,
    "regular": CircleLitecoinIconRegularDuotone,
    "thin": CircleLitecoinIconThinDuotone,
  },
  "sharp": {
    "light": CircleLitecoinIconLightSharp,
    "regular": CircleLitecoinIconRegularSharp,
    "solid": CircleLitecoinIconSolidSharp,
    "thin": CircleLitecoinIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleLitecoinIconLightSharpDuotone,
    "regular": CircleLitecoinIconRegularSharpDuotone,
    "solid": CircleLitecoinIconSolidSharpDuotone,
    "thin": CircleLitecoinIconThinSharpDuotone,
  },
};

export const CircleLitecoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
