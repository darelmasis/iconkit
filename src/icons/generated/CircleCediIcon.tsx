import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleCediIconLight as CircleCediIconLightClassic, CircleCediIconRegular as CircleCediIconRegularClassic, CircleCediIconSolid as CircleCediIconSolidClassic, CircleCediIconThin as CircleCediIconThinClassic } from "../static/classic/c.js";
import { CircleCediIconDefault as CircleCediIconDefaultDuotone, CircleCediIconLight as CircleCediIconLightDuotone, CircleCediIconRegular as CircleCediIconRegularDuotone, CircleCediIconThin as CircleCediIconThinDuotone } from "../static/duotone/c.js";
import { CircleCediIconLight as CircleCediIconLightSharp, CircleCediIconRegular as CircleCediIconRegularSharp, CircleCediIconSolid as CircleCediIconSolidSharp, CircleCediIconThin as CircleCediIconThinSharp } from "../static/sharp/c.js";
import { CircleCediIconLight as CircleCediIconLightSharpDuotone, CircleCediIconRegular as CircleCediIconRegularSharpDuotone, CircleCediIconSolid as CircleCediIconSolidSharpDuotone, CircleCediIconThin as CircleCediIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleCediIconLightClassic,
    "regular": CircleCediIconRegularClassic,
    "solid": CircleCediIconSolidClassic,
    "thin": CircleCediIconThinClassic,
  },
  "duotone": {
    "default": CircleCediIconDefaultDuotone,
    "light": CircleCediIconLightDuotone,
    "regular": CircleCediIconRegularDuotone,
    "thin": CircleCediIconThinDuotone,
  },
  "sharp": {
    "light": CircleCediIconLightSharp,
    "regular": CircleCediIconRegularSharp,
    "solid": CircleCediIconSolidSharp,
    "thin": CircleCediIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleCediIconLightSharpDuotone,
    "regular": CircleCediIconRegularSharpDuotone,
    "solid": CircleCediIconSolidSharpDuotone,
    "thin": CircleCediIconThinSharpDuotone,
  },
};

export const CircleCediIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
