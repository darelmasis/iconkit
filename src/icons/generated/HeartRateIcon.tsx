import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartRateIconLight as HeartRateIconLightClassic, HeartRateIconRegular as HeartRateIconRegularClassic, HeartRateIconSolid as HeartRateIconSolidClassic, HeartRateIconThin as HeartRateIconThinClassic } from "../static/classic/h.js";
import { HeartRateIconLight as HeartRateIconLightDuotone, HeartRateIconRegular as HeartRateIconRegularDuotone, HeartRateIconThin as HeartRateIconThinDuotone } from "../static/duotone/h.js";
import { HeartRateIconLight as HeartRateIconLightSharp, HeartRateIconRegular as HeartRateIconRegularSharp, HeartRateIconSolid as HeartRateIconSolidSharp, HeartRateIconThin as HeartRateIconThinSharp } from "../static/sharp/h.js";
import { HeartRateIconLight as HeartRateIconLightSharpDuotone, HeartRateIconRegular as HeartRateIconRegularSharpDuotone, HeartRateIconThin as HeartRateIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartRateIconLightClassic,
    "regular": HeartRateIconRegularClassic,
    "solid": HeartRateIconSolidClassic,
    "thin": HeartRateIconThinClassic,
  },
  "duotone": {
    "light": HeartRateIconLightDuotone,
    "regular": HeartRateIconRegularDuotone,
    "thin": HeartRateIconThinDuotone,
  },
  "sharp": {
    "light": HeartRateIconLightSharp,
    "regular": HeartRateIconRegularSharp,
    "solid": HeartRateIconSolidSharp,
    "thin": HeartRateIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartRateIconLightSharpDuotone,
    "regular": HeartRateIconRegularSharpDuotone,
    "thin": HeartRateIconThinSharpDuotone,
  },
};

export const HeartRateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
