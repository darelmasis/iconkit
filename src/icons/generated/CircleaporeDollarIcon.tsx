import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleaporeDollarIconLight as CircleaporeDollarIconLightClassic, CircleaporeDollarIconRegular as CircleaporeDollarIconRegularClassic, CircleaporeDollarIconSolid as CircleaporeDollarIconSolidClassic, CircleaporeDollarIconThin as CircleaporeDollarIconThinClassic } from "../static/classic/c.js";
import { CircleaporeDollarIconDefault as CircleaporeDollarIconDefaultDuotone, CircleaporeDollarIconLight as CircleaporeDollarIconLightDuotone, CircleaporeDollarIconRegular as CircleaporeDollarIconRegularDuotone, CircleaporeDollarIconThin as CircleaporeDollarIconThinDuotone } from "../static/duotone/c.js";
import { CircleaporeDollarIconLight as CircleaporeDollarIconLightSharp, CircleaporeDollarIconRegular as CircleaporeDollarIconRegularSharp, CircleaporeDollarIconSolid as CircleaporeDollarIconSolidSharp, CircleaporeDollarIconThin as CircleaporeDollarIconThinSharp } from "../static/sharp/c.js";
import { CircleaporeDollarIconLight as CircleaporeDollarIconLightSharpDuotone, CircleaporeDollarIconRegular as CircleaporeDollarIconRegularSharpDuotone, CircleaporeDollarIconSolid as CircleaporeDollarIconSolidSharpDuotone, CircleaporeDollarIconThin as CircleaporeDollarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleaporeDollarIconLightClassic,
    "regular": CircleaporeDollarIconRegularClassic,
    "solid": CircleaporeDollarIconSolidClassic,
    "thin": CircleaporeDollarIconThinClassic,
  },
  "duotone": {
    "default": CircleaporeDollarIconDefaultDuotone,
    "light": CircleaporeDollarIconLightDuotone,
    "regular": CircleaporeDollarIconRegularDuotone,
    "thin": CircleaporeDollarIconThinDuotone,
  },
  "sharp": {
    "light": CircleaporeDollarIconLightSharp,
    "regular": CircleaporeDollarIconRegularSharp,
    "solid": CircleaporeDollarIconSolidSharp,
    "thin": CircleaporeDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleaporeDollarIconLightSharpDuotone,
    "regular": CircleaporeDollarIconRegularSharpDuotone,
    "solid": CircleaporeDollarIconSolidSharpDuotone,
    "thin": CircleaporeDollarIconThinSharpDuotone,
  },
};

export const CircleaporeDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
