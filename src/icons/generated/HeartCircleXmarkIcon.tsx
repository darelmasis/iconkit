import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartCircleXmarkIconLight as HeartCircleXmarkIconLightClassic, HeartCircleXmarkIconRegular as HeartCircleXmarkIconRegularClassic, HeartCircleXmarkIconSolid as HeartCircleXmarkIconSolidClassic, HeartCircleXmarkIconThin as HeartCircleXmarkIconThinClassic } from "../static/classic/h.js";
import { HeartCircleXmarkIconDefault as HeartCircleXmarkIconDefaultDuotone, HeartCircleXmarkIconLight as HeartCircleXmarkIconLightDuotone, HeartCircleXmarkIconRegular as HeartCircleXmarkIconRegularDuotone, HeartCircleXmarkIconThin as HeartCircleXmarkIconThinDuotone } from "../static/duotone/h.js";
import { HeartCircleXmarkIconLight as HeartCircleXmarkIconLightSharp, HeartCircleXmarkIconRegular as HeartCircleXmarkIconRegularSharp, HeartCircleXmarkIconSolid as HeartCircleXmarkIconSolidSharp, HeartCircleXmarkIconThin as HeartCircleXmarkIconThinSharp } from "../static/sharp/h.js";
import { HeartCircleXmarkIconLight as HeartCircleXmarkIconLightSharpDuotone, HeartCircleXmarkIconRegular as HeartCircleXmarkIconRegularSharpDuotone, HeartCircleXmarkIconSolid as HeartCircleXmarkIconSolidSharpDuotone, HeartCircleXmarkIconThin as HeartCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartCircleXmarkIconLightClassic,
    "regular": HeartCircleXmarkIconRegularClassic,
    "solid": HeartCircleXmarkIconSolidClassic,
    "thin": HeartCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": HeartCircleXmarkIconDefaultDuotone,
    "light": HeartCircleXmarkIconLightDuotone,
    "regular": HeartCircleXmarkIconRegularDuotone,
    "thin": HeartCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": HeartCircleXmarkIconLightSharp,
    "regular": HeartCircleXmarkIconRegularSharp,
    "solid": HeartCircleXmarkIconSolidSharp,
    "thin": HeartCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartCircleXmarkIconLightSharpDuotone,
    "regular": HeartCircleXmarkIconRegularSharpDuotone,
    "solid": HeartCircleXmarkIconSolidSharpDuotone,
    "thin": HeartCircleXmarkIconThinSharpDuotone,
  },
};

export const HeartCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
