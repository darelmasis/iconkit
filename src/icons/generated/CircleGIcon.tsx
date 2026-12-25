import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleGIconLight as CircleGIconLightClassic, CircleGIconRegular as CircleGIconRegularClassic, CircleGIconSolid as CircleGIconSolidClassic, CircleGIconThin as CircleGIconThinClassic } from "../static/classic/c.js";
import { CircleGIconDefault as CircleGIconDefaultDuotone, CircleGIconLight as CircleGIconLightDuotone, CircleGIconRegular as CircleGIconRegularDuotone, CircleGIconThin as CircleGIconThinDuotone } from "../static/duotone/c.js";
import { CircleGIconLight as CircleGIconLightSharp, CircleGIconRegular as CircleGIconRegularSharp, CircleGIconSolid as CircleGIconSolidSharp, CircleGIconThin as CircleGIconThinSharp } from "../static/sharp/c.js";
import { CircleGIconLight as CircleGIconLightSharpDuotone, CircleGIconRegular as CircleGIconRegularSharpDuotone, CircleGIconSolid as CircleGIconSolidSharpDuotone, CircleGIconThin as CircleGIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleGIconLightClassic,
    "regular": CircleGIconRegularClassic,
    "solid": CircleGIconSolidClassic,
    "thin": CircleGIconThinClassic,
  },
  "duotone": {
    "default": CircleGIconDefaultDuotone,
    "light": CircleGIconLightDuotone,
    "regular": CircleGIconRegularDuotone,
    "thin": CircleGIconThinDuotone,
  },
  "sharp": {
    "light": CircleGIconLightSharp,
    "regular": CircleGIconRegularSharp,
    "solid": CircleGIconSolidSharp,
    "thin": CircleGIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleGIconLightSharpDuotone,
    "regular": CircleGIconRegularSharpDuotone,
    "solid": CircleGIconSolidSharpDuotone,
    "thin": CircleGIconThinSharpDuotone,
  },
};

export const CircleGIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
