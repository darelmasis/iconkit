import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleNIconLight as CircleNIconLightClassic, CircleNIconRegular as CircleNIconRegularClassic, CircleNIconSolid as CircleNIconSolidClassic, CircleNIconThin as CircleNIconThinClassic } from "../static/classic/c.js";
import { CircleNIconDefault as CircleNIconDefaultDuotone, CircleNIconLight as CircleNIconLightDuotone, CircleNIconRegular as CircleNIconRegularDuotone, CircleNIconThin as CircleNIconThinDuotone } from "../static/duotone/c.js";
import { CircleNIconLight as CircleNIconLightSharp, CircleNIconRegular as CircleNIconRegularSharp, CircleNIconSolid as CircleNIconSolidSharp, CircleNIconThin as CircleNIconThinSharp } from "../static/sharp/c.js";
import { CircleNIconLight as CircleNIconLightSharpDuotone, CircleNIconRegular as CircleNIconRegularSharpDuotone, CircleNIconSolid as CircleNIconSolidSharpDuotone, CircleNIconThin as CircleNIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleNIconLightClassic,
    "regular": CircleNIconRegularClassic,
    "solid": CircleNIconSolidClassic,
    "thin": CircleNIconThinClassic,
  },
  "duotone": {
    "default": CircleNIconDefaultDuotone,
    "light": CircleNIconLightDuotone,
    "regular": CircleNIconRegularDuotone,
    "thin": CircleNIconThinDuotone,
  },
  "sharp": {
    "light": CircleNIconLightSharp,
    "regular": CircleNIconRegularSharp,
    "solid": CircleNIconSolidSharp,
    "thin": CircleNIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleNIconLightSharpDuotone,
    "regular": CircleNIconRegularSharpDuotone,
    "solid": CircleNIconSolidSharpDuotone,
    "thin": CircleNIconThinSharpDuotone,
  },
};

export const CircleNIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
