import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartCircleBoltIconLight as HeartCircleBoltIconLightClassic, HeartCircleBoltIconRegular as HeartCircleBoltIconRegularClassic, HeartCircleBoltIconSolid as HeartCircleBoltIconSolidClassic, HeartCircleBoltIconThin as HeartCircleBoltIconThinClassic } from "../static/classic/h.js";
import { HeartCircleBoltIconDefault as HeartCircleBoltIconDefaultDuotone, HeartCircleBoltIconLight as HeartCircleBoltIconLightDuotone, HeartCircleBoltIconRegular as HeartCircleBoltIconRegularDuotone, HeartCircleBoltIconThin as HeartCircleBoltIconThinDuotone } from "../static/duotone/h.js";
import { HeartCircleBoltIconLight as HeartCircleBoltIconLightSharp, HeartCircleBoltIconRegular as HeartCircleBoltIconRegularSharp, HeartCircleBoltIconSolid as HeartCircleBoltIconSolidSharp, HeartCircleBoltIconThin as HeartCircleBoltIconThinSharp } from "../static/sharp/h.js";
import { HeartCircleBoltIconLight as HeartCircleBoltIconLightSharpDuotone, HeartCircleBoltIconRegular as HeartCircleBoltIconRegularSharpDuotone, HeartCircleBoltIconSolid as HeartCircleBoltIconSolidSharpDuotone, HeartCircleBoltIconThin as HeartCircleBoltIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartCircleBoltIconLightClassic,
    "regular": HeartCircleBoltIconRegularClassic,
    "solid": HeartCircleBoltIconSolidClassic,
    "thin": HeartCircleBoltIconThinClassic,
  },
  "duotone": {
    "default": HeartCircleBoltIconDefaultDuotone,
    "light": HeartCircleBoltIconLightDuotone,
    "regular": HeartCircleBoltIconRegularDuotone,
    "thin": HeartCircleBoltIconThinDuotone,
  },
  "sharp": {
    "light": HeartCircleBoltIconLightSharp,
    "regular": HeartCircleBoltIconRegularSharp,
    "solid": HeartCircleBoltIconSolidSharp,
    "thin": HeartCircleBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartCircleBoltIconLightSharpDuotone,
    "regular": HeartCircleBoltIconRegularSharpDuotone,
    "solid": HeartCircleBoltIconSolidSharpDuotone,
    "thin": HeartCircleBoltIconThinSharpDuotone,
  },
};

export const HeartCircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
