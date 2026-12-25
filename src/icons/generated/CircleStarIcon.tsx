import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleStarIconLight as CircleStarIconLightClassic, CircleStarIconRegular as CircleStarIconRegularClassic, CircleStarIconSolid as CircleStarIconSolidClassic, CircleStarIconThin as CircleStarIconThinClassic } from "../static/classic/c.js";
import { CircleStarIconDefault as CircleStarIconDefaultDuotone, CircleStarIconLight as CircleStarIconLightDuotone, CircleStarIconRegular as CircleStarIconRegularDuotone, CircleStarIconThin as CircleStarIconThinDuotone } from "../static/duotone/c.js";
import { CircleStarIconLight as CircleStarIconLightSharp, CircleStarIconRegular as CircleStarIconRegularSharp, CircleStarIconSolid as CircleStarIconSolidSharp, CircleStarIconThin as CircleStarIconThinSharp } from "../static/sharp/c.js";
import { CircleStarIconLight as CircleStarIconLightSharpDuotone, CircleStarIconRegular as CircleStarIconRegularSharpDuotone, CircleStarIconSolid as CircleStarIconSolidSharpDuotone, CircleStarIconThin as CircleStarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleStarIconLightClassic,
    "regular": CircleStarIconRegularClassic,
    "solid": CircleStarIconSolidClassic,
    "thin": CircleStarIconThinClassic,
  },
  "duotone": {
    "default": CircleStarIconDefaultDuotone,
    "light": CircleStarIconLightDuotone,
    "regular": CircleStarIconRegularDuotone,
    "thin": CircleStarIconThinDuotone,
  },
  "sharp": {
    "light": CircleStarIconLightSharp,
    "regular": CircleStarIconRegularSharp,
    "solid": CircleStarIconSolidSharp,
    "thin": CircleStarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleStarIconLightSharpDuotone,
    "regular": CircleStarIconRegularSharpDuotone,
    "solid": CircleStarIconSolidSharpDuotone,
    "thin": CircleStarIconThinSharpDuotone,
  },
};

export const CircleStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
