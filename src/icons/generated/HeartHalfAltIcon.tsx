import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartHalfAltIconLight as HeartHalfAltIconLightClassic, HeartHalfAltIconRegular as HeartHalfAltIconRegularClassic, HeartHalfAltIconSolid as HeartHalfAltIconSolidClassic, HeartHalfAltIconThin as HeartHalfAltIconThinClassic } from "../static/classic/h.js";
import { HeartHalfAltIconDefault as HeartHalfAltIconDefaultDuotone, HeartHalfAltIconLight as HeartHalfAltIconLightDuotone, HeartHalfAltIconRegular as HeartHalfAltIconRegularDuotone, HeartHalfAltIconThin as HeartHalfAltIconThinDuotone } from "../static/duotone/h.js";
import { HeartHalfAltIconLight as HeartHalfAltIconLightSharp, HeartHalfAltIconRegular as HeartHalfAltIconRegularSharp, HeartHalfAltIconSolid as HeartHalfAltIconSolidSharp, HeartHalfAltIconThin as HeartHalfAltIconThinSharp } from "../static/sharp/h.js";
import { HeartHalfAltIconLight as HeartHalfAltIconLightSharpDuotone, HeartHalfAltIconRegular as HeartHalfAltIconRegularSharpDuotone, HeartHalfAltIconSolid as HeartHalfAltIconSolidSharpDuotone, HeartHalfAltIconThin as HeartHalfAltIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartHalfAltIconLightClassic,
    "regular": HeartHalfAltIconRegularClassic,
    "solid": HeartHalfAltIconSolidClassic,
    "thin": HeartHalfAltIconThinClassic,
  },
  "duotone": {
    "default": HeartHalfAltIconDefaultDuotone,
    "light": HeartHalfAltIconLightDuotone,
    "regular": HeartHalfAltIconRegularDuotone,
    "thin": HeartHalfAltIconThinDuotone,
  },
  "sharp": {
    "light": HeartHalfAltIconLightSharp,
    "regular": HeartHalfAltIconRegularSharp,
    "solid": HeartHalfAltIconSolidSharp,
    "thin": HeartHalfAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartHalfAltIconLightSharpDuotone,
    "regular": HeartHalfAltIconRegularSharpDuotone,
    "solid": HeartHalfAltIconSolidSharpDuotone,
    "thin": HeartHalfAltIconThinSharpDuotone,
  },
};

export const HeartHalfAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
