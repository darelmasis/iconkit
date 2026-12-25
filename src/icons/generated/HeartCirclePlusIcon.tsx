import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartCirclePlusIconLight as HeartCirclePlusIconLightClassic, HeartCirclePlusIconRegular as HeartCirclePlusIconRegularClassic, HeartCirclePlusIconSolid as HeartCirclePlusIconSolidClassic, HeartCirclePlusIconThin as HeartCirclePlusIconThinClassic } from "../static/classic/h.js";
import { HeartCirclePlusIconDefault as HeartCirclePlusIconDefaultDuotone, HeartCirclePlusIconLight as HeartCirclePlusIconLightDuotone, HeartCirclePlusIconRegular as HeartCirclePlusIconRegularDuotone, HeartCirclePlusIconThin as HeartCirclePlusIconThinDuotone } from "../static/duotone/h.js";
import { HeartCirclePlusIconLight as HeartCirclePlusIconLightSharp, HeartCirclePlusIconRegular as HeartCirclePlusIconRegularSharp, HeartCirclePlusIconSolid as HeartCirclePlusIconSolidSharp, HeartCirclePlusIconThin as HeartCirclePlusIconThinSharp } from "../static/sharp/h.js";
import { HeartCirclePlusIconLight as HeartCirclePlusIconLightSharpDuotone, HeartCirclePlusIconRegular as HeartCirclePlusIconRegularSharpDuotone, HeartCirclePlusIconSolid as HeartCirclePlusIconSolidSharpDuotone, HeartCirclePlusIconThin as HeartCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartCirclePlusIconLightClassic,
    "regular": HeartCirclePlusIconRegularClassic,
    "solid": HeartCirclePlusIconSolidClassic,
    "thin": HeartCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": HeartCirclePlusIconDefaultDuotone,
    "light": HeartCirclePlusIconLightDuotone,
    "regular": HeartCirclePlusIconRegularDuotone,
    "thin": HeartCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": HeartCirclePlusIconLightSharp,
    "regular": HeartCirclePlusIconRegularSharp,
    "solid": HeartCirclePlusIconSolidSharp,
    "thin": HeartCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartCirclePlusIconLightSharpDuotone,
    "regular": HeartCirclePlusIconRegularSharpDuotone,
    "solid": HeartCirclePlusIconSolidSharpDuotone,
    "thin": HeartCirclePlusIconThinSharpDuotone,
  },
};

export const HeartCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
