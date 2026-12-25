import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleSmallIconLight as CircleSmallIconLightClassic, CircleSmallIconRegular as CircleSmallIconRegularClassic, CircleSmallIconSolid as CircleSmallIconSolidClassic, CircleSmallIconThin as CircleSmallIconThinClassic } from "../static/classic/c.js";
import { CircleSmallIconLight as CircleSmallIconLightDuotone, CircleSmallIconRegular as CircleSmallIconRegularDuotone, CircleSmallIconThin as CircleSmallIconThinDuotone } from "../static/duotone/c.js";
import { CircleSmallIconLight as CircleSmallIconLightSharp, CircleSmallIconRegular as CircleSmallIconRegularSharp, CircleSmallIconSolid as CircleSmallIconSolidSharp, CircleSmallIconThin as CircleSmallIconThinSharp } from "../static/sharp/c.js";
import { CircleSmallIconLight as CircleSmallIconLightSharpDuotone, CircleSmallIconRegular as CircleSmallIconRegularSharpDuotone, CircleSmallIconThin as CircleSmallIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleSmallIconLightClassic,
    "regular": CircleSmallIconRegularClassic,
    "solid": CircleSmallIconSolidClassic,
    "thin": CircleSmallIconThinClassic,
  },
  "duotone": {
    "light": CircleSmallIconLightDuotone,
    "regular": CircleSmallIconRegularDuotone,
    "thin": CircleSmallIconThinDuotone,
  },
  "sharp": {
    "light": CircleSmallIconLightSharp,
    "regular": CircleSmallIconRegularSharp,
    "solid": CircleSmallIconSolidSharp,
    "thin": CircleSmallIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleSmallIconLightSharpDuotone,
    "regular": CircleSmallIconRegularSharpDuotone,
    "thin": CircleSmallIconThinSharpDuotone,
  },
};

export const CircleSmallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
