import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleMIconLight as CircleMIconLightClassic, CircleMIconRegular as CircleMIconRegularClassic, CircleMIconSolid as CircleMIconSolidClassic, CircleMIconThin as CircleMIconThinClassic } from "../static/classic/c.js";
import { CircleMIconDefault as CircleMIconDefaultDuotone, CircleMIconLight as CircleMIconLightDuotone, CircleMIconRegular as CircleMIconRegularDuotone, CircleMIconThin as CircleMIconThinDuotone } from "../static/duotone/c.js";
import { CircleMIconLight as CircleMIconLightSharp, CircleMIconRegular as CircleMIconRegularSharp, CircleMIconSolid as CircleMIconSolidSharp, CircleMIconThin as CircleMIconThinSharp } from "../static/sharp/c.js";
import { CircleMIconLight as CircleMIconLightSharpDuotone, CircleMIconRegular as CircleMIconRegularSharpDuotone, CircleMIconSolid as CircleMIconSolidSharpDuotone, CircleMIconThin as CircleMIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleMIconLightClassic,
    "regular": CircleMIconRegularClassic,
    "solid": CircleMIconSolidClassic,
    "thin": CircleMIconThinClassic,
  },
  "duotone": {
    "default": CircleMIconDefaultDuotone,
    "light": CircleMIconLightDuotone,
    "regular": CircleMIconRegularDuotone,
    "thin": CircleMIconThinDuotone,
  },
  "sharp": {
    "light": CircleMIconLightSharp,
    "regular": CircleMIconRegularSharp,
    "solid": CircleMIconSolidSharp,
    "thin": CircleMIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleMIconLightSharpDuotone,
    "regular": CircleMIconRegularSharpDuotone,
    "solid": CircleMIconSolidSharpDuotone,
    "thin": CircleMIconThinSharpDuotone,
  },
};

export const CircleMIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
