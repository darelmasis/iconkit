import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleVIconLight as CircleVIconLightClassic, CircleVIconRegular as CircleVIconRegularClassic, CircleVIconSolid as CircleVIconSolidClassic, CircleVIconThin as CircleVIconThinClassic } from "../static/classic/c.js";
import { CircleVIconDefault as CircleVIconDefaultDuotone, CircleVIconLight as CircleVIconLightDuotone, CircleVIconRegular as CircleVIconRegularDuotone, CircleVIconThin as CircleVIconThinDuotone } from "../static/duotone/c.js";
import { CircleVIconLight as CircleVIconLightSharp, CircleVIconRegular as CircleVIconRegularSharp, CircleVIconSolid as CircleVIconSolidSharp, CircleVIconThin as CircleVIconThinSharp } from "../static/sharp/c.js";
import { CircleVIconLight as CircleVIconLightSharpDuotone, CircleVIconRegular as CircleVIconRegularSharpDuotone, CircleVIconSolid as CircleVIconSolidSharpDuotone, CircleVIconThin as CircleVIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleVIconLightClassic,
    "regular": CircleVIconRegularClassic,
    "solid": CircleVIconSolidClassic,
    "thin": CircleVIconThinClassic,
  },
  "duotone": {
    "default": CircleVIconDefaultDuotone,
    "light": CircleVIconLightDuotone,
    "regular": CircleVIconRegularDuotone,
    "thin": CircleVIconThinDuotone,
  },
  "sharp": {
    "light": CircleVIconLightSharp,
    "regular": CircleVIconRegularSharp,
    "solid": CircleVIconSolidSharp,
    "thin": CircleVIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleVIconLightSharpDuotone,
    "regular": CircleVIconRegularSharpDuotone,
    "solid": CircleVIconSolidSharpDuotone,
    "thin": CircleVIconThinSharpDuotone,
  },
};

export const CircleVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
