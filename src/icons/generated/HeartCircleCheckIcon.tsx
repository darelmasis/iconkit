import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartCircleCheckIconLight as HeartCircleCheckIconLightClassic, HeartCircleCheckIconRegular as HeartCircleCheckIconRegularClassic, HeartCircleCheckIconSolid as HeartCircleCheckIconSolidClassic, HeartCircleCheckIconThin as HeartCircleCheckIconThinClassic } from "../static/classic/h.js";
import { HeartCircleCheckIconDefault as HeartCircleCheckIconDefaultDuotone, HeartCircleCheckIconLight as HeartCircleCheckIconLightDuotone, HeartCircleCheckIconRegular as HeartCircleCheckIconRegularDuotone, HeartCircleCheckIconThin as HeartCircleCheckIconThinDuotone } from "../static/duotone/h.js";
import { HeartCircleCheckIconLight as HeartCircleCheckIconLightSharp, HeartCircleCheckIconRegular as HeartCircleCheckIconRegularSharp, HeartCircleCheckIconSolid as HeartCircleCheckIconSolidSharp, HeartCircleCheckIconThin as HeartCircleCheckIconThinSharp } from "../static/sharp/h.js";
import { HeartCircleCheckIconLight as HeartCircleCheckIconLightSharpDuotone, HeartCircleCheckIconRegular as HeartCircleCheckIconRegularSharpDuotone, HeartCircleCheckIconSolid as HeartCircleCheckIconSolidSharpDuotone, HeartCircleCheckIconThin as HeartCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartCircleCheckIconLightClassic,
    "regular": HeartCircleCheckIconRegularClassic,
    "solid": HeartCircleCheckIconSolidClassic,
    "thin": HeartCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": HeartCircleCheckIconDefaultDuotone,
    "light": HeartCircleCheckIconLightDuotone,
    "regular": HeartCircleCheckIconRegularDuotone,
    "thin": HeartCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": HeartCircleCheckIconLightSharp,
    "regular": HeartCircleCheckIconRegularSharp,
    "solid": HeartCircleCheckIconSolidSharp,
    "thin": HeartCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartCircleCheckIconLightSharpDuotone,
    "regular": HeartCircleCheckIconRegularSharpDuotone,
    "solid": HeartCircleCheckIconSolidSharpDuotone,
    "thin": HeartCircleCheckIconThinSharpDuotone,
  },
};

export const HeartCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
