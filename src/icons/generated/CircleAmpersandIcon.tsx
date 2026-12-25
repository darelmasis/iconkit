import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleAmpersandIconLight as CircleAmpersandIconLightClassic, CircleAmpersandIconRegular as CircleAmpersandIconRegularClassic, CircleAmpersandIconSolid as CircleAmpersandIconSolidClassic, CircleAmpersandIconThin as CircleAmpersandIconThinClassic } from "../static/classic/c.js";
import { CircleAmpersandIconDefault as CircleAmpersandIconDefaultDuotone, CircleAmpersandIconLight as CircleAmpersandIconLightDuotone, CircleAmpersandIconRegular as CircleAmpersandIconRegularDuotone, CircleAmpersandIconThin as CircleAmpersandIconThinDuotone } from "../static/duotone/c.js";
import { CircleAmpersandIconLight as CircleAmpersandIconLightSharp, CircleAmpersandIconRegular as CircleAmpersandIconRegularSharp, CircleAmpersandIconSolid as CircleAmpersandIconSolidSharp, CircleAmpersandIconThin as CircleAmpersandIconThinSharp } from "../static/sharp/c.js";
import { CircleAmpersandIconLight as CircleAmpersandIconLightSharpDuotone, CircleAmpersandIconRegular as CircleAmpersandIconRegularSharpDuotone, CircleAmpersandIconSolid as CircleAmpersandIconSolidSharpDuotone, CircleAmpersandIconThin as CircleAmpersandIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleAmpersandIconLightClassic,
    "regular": CircleAmpersandIconRegularClassic,
    "solid": CircleAmpersandIconSolidClassic,
    "thin": CircleAmpersandIconThinClassic,
  },
  "duotone": {
    "default": CircleAmpersandIconDefaultDuotone,
    "light": CircleAmpersandIconLightDuotone,
    "regular": CircleAmpersandIconRegularDuotone,
    "thin": CircleAmpersandIconThinDuotone,
  },
  "sharp": {
    "light": CircleAmpersandIconLightSharp,
    "regular": CircleAmpersandIconRegularSharp,
    "solid": CircleAmpersandIconSolidSharp,
    "thin": CircleAmpersandIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleAmpersandIconLightSharpDuotone,
    "regular": CircleAmpersandIconRegularSharpDuotone,
    "solid": CircleAmpersandIconSolidSharpDuotone,
    "thin": CircleAmpersandIconThinSharpDuotone,
  },
};

export const CircleAmpersandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
