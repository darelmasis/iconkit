import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleEuroIconLight as CircleEuroIconLightClassic, CircleEuroIconRegular as CircleEuroIconRegularClassic, CircleEuroIconSolid as CircleEuroIconSolidClassic, CircleEuroIconThin as CircleEuroIconThinClassic } from "../static/classic/c.js";
import { CircleEuroIconDefault as CircleEuroIconDefaultDuotone, CircleEuroIconLight as CircleEuroIconLightDuotone, CircleEuroIconRegular as CircleEuroIconRegularDuotone, CircleEuroIconThin as CircleEuroIconThinDuotone } from "../static/duotone/c.js";
import { CircleEuroIconLight as CircleEuroIconLightSharp, CircleEuroIconRegular as CircleEuroIconRegularSharp, CircleEuroIconSolid as CircleEuroIconSolidSharp, CircleEuroIconThin as CircleEuroIconThinSharp } from "../static/sharp/c.js";
import { CircleEuroIconLight as CircleEuroIconLightSharpDuotone, CircleEuroIconRegular as CircleEuroIconRegularSharpDuotone, CircleEuroIconSolid as CircleEuroIconSolidSharpDuotone, CircleEuroIconThin as CircleEuroIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleEuroIconLightClassic,
    "regular": CircleEuroIconRegularClassic,
    "solid": CircleEuroIconSolidClassic,
    "thin": CircleEuroIconThinClassic,
  },
  "duotone": {
    "default": CircleEuroIconDefaultDuotone,
    "light": CircleEuroIconLightDuotone,
    "regular": CircleEuroIconRegularDuotone,
    "thin": CircleEuroIconThinDuotone,
  },
  "sharp": {
    "light": CircleEuroIconLightSharp,
    "regular": CircleEuroIconRegularSharp,
    "solid": CircleEuroIconSolidSharp,
    "thin": CircleEuroIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleEuroIconLightSharpDuotone,
    "regular": CircleEuroIconRegularSharpDuotone,
    "solid": CircleEuroIconSolidSharpDuotone,
    "thin": CircleEuroIconThinSharpDuotone,
  },
};

export const CircleEuroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
