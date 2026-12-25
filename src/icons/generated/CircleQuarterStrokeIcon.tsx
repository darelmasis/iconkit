import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleQuarterStrokeIconLight as CircleQuarterStrokeIconLightClassic, CircleQuarterStrokeIconRegular as CircleQuarterStrokeIconRegularClassic, CircleQuarterStrokeIconSolid as CircleQuarterStrokeIconSolidClassic, CircleQuarterStrokeIconThin as CircleQuarterStrokeIconThinClassic } from "../static/classic/c.js";
import { CircleQuarterStrokeIconDefault as CircleQuarterStrokeIconDefaultDuotone, CircleQuarterStrokeIconLight as CircleQuarterStrokeIconLightDuotone, CircleQuarterStrokeIconRegular as CircleQuarterStrokeIconRegularDuotone, CircleQuarterStrokeIconThin as CircleQuarterStrokeIconThinDuotone } from "../static/duotone/c.js";
import { CircleQuarterStrokeIconLight as CircleQuarterStrokeIconLightSharp, CircleQuarterStrokeIconRegular as CircleQuarterStrokeIconRegularSharp, CircleQuarterStrokeIconSolid as CircleQuarterStrokeIconSolidSharp, CircleQuarterStrokeIconThin as CircleQuarterStrokeIconThinSharp } from "../static/sharp/c.js";
import { CircleQuarterStrokeIconLight as CircleQuarterStrokeIconLightSharpDuotone, CircleQuarterStrokeIconRegular as CircleQuarterStrokeIconRegularSharpDuotone, CircleQuarterStrokeIconSolid as CircleQuarterStrokeIconSolidSharpDuotone, CircleQuarterStrokeIconThin as CircleQuarterStrokeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleQuarterStrokeIconLightClassic,
    "regular": CircleQuarterStrokeIconRegularClassic,
    "solid": CircleQuarterStrokeIconSolidClassic,
    "thin": CircleQuarterStrokeIconThinClassic,
  },
  "duotone": {
    "default": CircleQuarterStrokeIconDefaultDuotone,
    "light": CircleQuarterStrokeIconLightDuotone,
    "regular": CircleQuarterStrokeIconRegularDuotone,
    "thin": CircleQuarterStrokeIconThinDuotone,
  },
  "sharp": {
    "light": CircleQuarterStrokeIconLightSharp,
    "regular": CircleQuarterStrokeIconRegularSharp,
    "solid": CircleQuarterStrokeIconSolidSharp,
    "thin": CircleQuarterStrokeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleQuarterStrokeIconLightSharpDuotone,
    "regular": CircleQuarterStrokeIconRegularSharpDuotone,
    "solid": CircleQuarterStrokeIconSolidSharpDuotone,
    "thin": CircleQuarterStrokeIconThinSharpDuotone,
  },
};

export const CircleQuarterStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
