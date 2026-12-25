import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartCircleMinusIconLight as HeartCircleMinusIconLightClassic, HeartCircleMinusIconRegular as HeartCircleMinusIconRegularClassic, HeartCircleMinusIconSolid as HeartCircleMinusIconSolidClassic, HeartCircleMinusIconThin as HeartCircleMinusIconThinClassic } from "../static/classic/h.js";
import { HeartCircleMinusIconDefault as HeartCircleMinusIconDefaultDuotone, HeartCircleMinusIconLight as HeartCircleMinusIconLightDuotone, HeartCircleMinusIconRegular as HeartCircleMinusIconRegularDuotone, HeartCircleMinusIconThin as HeartCircleMinusIconThinDuotone } from "../static/duotone/h.js";
import { HeartCircleMinusIconLight as HeartCircleMinusIconLightSharp, HeartCircleMinusIconRegular as HeartCircleMinusIconRegularSharp, HeartCircleMinusIconSolid as HeartCircleMinusIconSolidSharp, HeartCircleMinusIconThin as HeartCircleMinusIconThinSharp } from "../static/sharp/h.js";
import { HeartCircleMinusIconLight as HeartCircleMinusIconLightSharpDuotone, HeartCircleMinusIconRegular as HeartCircleMinusIconRegularSharpDuotone, HeartCircleMinusIconSolid as HeartCircleMinusIconSolidSharpDuotone, HeartCircleMinusIconThin as HeartCircleMinusIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartCircleMinusIconLightClassic,
    "regular": HeartCircleMinusIconRegularClassic,
    "solid": HeartCircleMinusIconSolidClassic,
    "thin": HeartCircleMinusIconThinClassic,
  },
  "duotone": {
    "default": HeartCircleMinusIconDefaultDuotone,
    "light": HeartCircleMinusIconLightDuotone,
    "regular": HeartCircleMinusIconRegularDuotone,
    "thin": HeartCircleMinusIconThinDuotone,
  },
  "sharp": {
    "light": HeartCircleMinusIconLightSharp,
    "regular": HeartCircleMinusIconRegularSharp,
    "solid": HeartCircleMinusIconSolidSharp,
    "thin": HeartCircleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartCircleMinusIconLightSharpDuotone,
    "regular": HeartCircleMinusIconRegularSharpDuotone,
    "solid": HeartCircleMinusIconSolidSharpDuotone,
    "thin": HeartCircleMinusIconThinSharpDuotone,
  },
};

export const HeartCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
