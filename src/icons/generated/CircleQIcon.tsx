import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleQIconLight as CircleQIconLightClassic, CircleQIconRegular as CircleQIconRegularClassic, CircleQIconSolid as CircleQIconSolidClassic, CircleQIconThin as CircleQIconThinClassic } from "../static/classic/c.js";
import { CircleQIconDefault as CircleQIconDefaultDuotone, CircleQIconLight as CircleQIconLightDuotone, CircleQIconRegular as CircleQIconRegularDuotone, CircleQIconThin as CircleQIconThinDuotone } from "../static/duotone/c.js";
import { CircleQIconLight as CircleQIconLightSharp, CircleQIconRegular as CircleQIconRegularSharp, CircleQIconSolid as CircleQIconSolidSharp, CircleQIconThin as CircleQIconThinSharp } from "../static/sharp/c.js";
import { CircleQIconLight as CircleQIconLightSharpDuotone, CircleQIconRegular as CircleQIconRegularSharpDuotone, CircleQIconSolid as CircleQIconSolidSharpDuotone, CircleQIconThin as CircleQIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleQIconLightClassic,
    "regular": CircleQIconRegularClassic,
    "solid": CircleQIconSolidClassic,
    "thin": CircleQIconThinClassic,
  },
  "duotone": {
    "default": CircleQIconDefaultDuotone,
    "light": CircleQIconLightDuotone,
    "regular": CircleQIconRegularDuotone,
    "thin": CircleQIconThinDuotone,
  },
  "sharp": {
    "light": CircleQIconLightSharp,
    "regular": CircleQIconRegularSharp,
    "solid": CircleQIconSolidSharp,
    "thin": CircleQIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleQIconLightSharpDuotone,
    "regular": CircleQIconRegularSharpDuotone,
    "solid": CircleQIconSolidSharpDuotone,
    "thin": CircleQIconThinSharpDuotone,
  },
};

export const CircleQIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
