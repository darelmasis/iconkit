import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleManatIconLight as CircleManatIconLightClassic, CircleManatIconRegular as CircleManatIconRegularClassic, CircleManatIconSolid as CircleManatIconSolidClassic, CircleManatIconThin as CircleManatIconThinClassic } from "../static/classic/c.js";
import { CircleManatIconDefault as CircleManatIconDefaultDuotone, CircleManatIconLight as CircleManatIconLightDuotone, CircleManatIconRegular as CircleManatIconRegularDuotone, CircleManatIconThin as CircleManatIconThinDuotone } from "../static/duotone/c.js";
import { CircleManatIconLight as CircleManatIconLightSharp, CircleManatIconRegular as CircleManatIconRegularSharp, CircleManatIconSolid as CircleManatIconSolidSharp, CircleManatIconThin as CircleManatIconThinSharp } from "../static/sharp/c.js";
import { CircleManatIconLight as CircleManatIconLightSharpDuotone, CircleManatIconRegular as CircleManatIconRegularSharpDuotone, CircleManatIconSolid as CircleManatIconSolidSharpDuotone, CircleManatIconThin as CircleManatIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleManatIconLightClassic,
    "regular": CircleManatIconRegularClassic,
    "solid": CircleManatIconSolidClassic,
    "thin": CircleManatIconThinClassic,
  },
  "duotone": {
    "default": CircleManatIconDefaultDuotone,
    "light": CircleManatIconLightDuotone,
    "regular": CircleManatIconRegularDuotone,
    "thin": CircleManatIconThinDuotone,
  },
  "sharp": {
    "light": CircleManatIconLightSharp,
    "regular": CircleManatIconRegularSharp,
    "solid": CircleManatIconSolidSharp,
    "thin": CircleManatIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleManatIconLightSharpDuotone,
    "regular": CircleManatIconRegularSharpDuotone,
    "solid": CircleManatIconSolidSharpDuotone,
    "thin": CircleManatIconThinSharpDuotone,
  },
};

export const CircleManatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
