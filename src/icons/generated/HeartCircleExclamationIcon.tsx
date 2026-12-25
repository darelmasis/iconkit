import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartCircleExclamationIconLight as HeartCircleExclamationIconLightClassic, HeartCircleExclamationIconRegular as HeartCircleExclamationIconRegularClassic, HeartCircleExclamationIconSolid as HeartCircleExclamationIconSolidClassic, HeartCircleExclamationIconThin as HeartCircleExclamationIconThinClassic } from "../static/classic/h.js";
import { HeartCircleExclamationIconDefault as HeartCircleExclamationIconDefaultDuotone, HeartCircleExclamationIconLight as HeartCircleExclamationIconLightDuotone, HeartCircleExclamationIconRegular as HeartCircleExclamationIconRegularDuotone, HeartCircleExclamationIconThin as HeartCircleExclamationIconThinDuotone } from "../static/duotone/h.js";
import { HeartCircleExclamationIconLight as HeartCircleExclamationIconLightSharp, HeartCircleExclamationIconRegular as HeartCircleExclamationIconRegularSharp, HeartCircleExclamationIconSolid as HeartCircleExclamationIconSolidSharp, HeartCircleExclamationIconThin as HeartCircleExclamationIconThinSharp } from "../static/sharp/h.js";
import { HeartCircleExclamationIconLight as HeartCircleExclamationIconLightSharpDuotone, HeartCircleExclamationIconRegular as HeartCircleExclamationIconRegularSharpDuotone, HeartCircleExclamationIconSolid as HeartCircleExclamationIconSolidSharpDuotone, HeartCircleExclamationIconThin as HeartCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartCircleExclamationIconLightClassic,
    "regular": HeartCircleExclamationIconRegularClassic,
    "solid": HeartCircleExclamationIconSolidClassic,
    "thin": HeartCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": HeartCircleExclamationIconDefaultDuotone,
    "light": HeartCircleExclamationIconLightDuotone,
    "regular": HeartCircleExclamationIconRegularDuotone,
    "thin": HeartCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": HeartCircleExclamationIconLightSharp,
    "regular": HeartCircleExclamationIconRegularSharp,
    "solid": HeartCircleExclamationIconSolidSharp,
    "thin": HeartCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartCircleExclamationIconLightSharpDuotone,
    "regular": HeartCircleExclamationIconRegularSharpDuotone,
    "solid": HeartCircleExclamationIconSolidSharpDuotone,
    "thin": HeartCircleExclamationIconThinSharpDuotone,
  },
};

export const HeartCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
