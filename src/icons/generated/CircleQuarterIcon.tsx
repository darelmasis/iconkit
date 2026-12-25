import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleQuarterIconLight as CircleQuarterIconLightClassic, CircleQuarterIconRegular as CircleQuarterIconRegularClassic, CircleQuarterIconSolid as CircleQuarterIconSolidClassic, CircleQuarterIconThin as CircleQuarterIconThinClassic } from "../static/classic/c.js";
import { CircleQuarterIconDefault as CircleQuarterIconDefaultDuotone, CircleQuarterIconLight as CircleQuarterIconLightDuotone, CircleQuarterIconRegular as CircleQuarterIconRegularDuotone, CircleQuarterIconThin as CircleQuarterIconThinDuotone } from "../static/duotone/c.js";
import { CircleQuarterIconLight as CircleQuarterIconLightSharp, CircleQuarterIconRegular as CircleQuarterIconRegularSharp, CircleQuarterIconSolid as CircleQuarterIconSolidSharp, CircleQuarterIconThin as CircleQuarterIconThinSharp } from "../static/sharp/c.js";
import { CircleQuarterIconLight as CircleQuarterIconLightSharpDuotone, CircleQuarterIconRegular as CircleQuarterIconRegularSharpDuotone, CircleQuarterIconSolid as CircleQuarterIconSolidSharpDuotone, CircleQuarterIconThin as CircleQuarterIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleQuarterIconLightClassic,
    "regular": CircleQuarterIconRegularClassic,
    "solid": CircleQuarterIconSolidClassic,
    "thin": CircleQuarterIconThinClassic,
  },
  "duotone": {
    "default": CircleQuarterIconDefaultDuotone,
    "light": CircleQuarterIconLightDuotone,
    "regular": CircleQuarterIconRegularDuotone,
    "thin": CircleQuarterIconThinDuotone,
  },
  "sharp": {
    "light": CircleQuarterIconLightSharp,
    "regular": CircleQuarterIconRegularSharp,
    "solid": CircleQuarterIconSolidSharp,
    "thin": CircleQuarterIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleQuarterIconLightSharpDuotone,
    "regular": CircleQuarterIconRegularSharpDuotone,
    "solid": CircleQuarterIconSolidSharpDuotone,
    "thin": CircleQuarterIconThinSharpDuotone,
  },
};

export const CircleQuarterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
