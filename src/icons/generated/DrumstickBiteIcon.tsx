import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DrumstickBiteIconLight as DrumstickBiteIconLightClassic, DrumstickBiteIconRegular as DrumstickBiteIconRegularClassic, DrumstickBiteIconSolid as DrumstickBiteIconSolidClassic, DrumstickBiteIconThin as DrumstickBiteIconThinClassic } from "../static/classic/d.js";
import { DrumstickBiteIconDefault as DrumstickBiteIconDefaultDuotone, DrumstickBiteIconLight as DrumstickBiteIconLightDuotone, DrumstickBiteIconRegular as DrumstickBiteIconRegularDuotone, DrumstickBiteIconThin as DrumstickBiteIconThinDuotone } from "../static/duotone/d.js";
import { DrumstickBiteIconLight as DrumstickBiteIconLightSharp, DrumstickBiteIconRegular as DrumstickBiteIconRegularSharp, DrumstickBiteIconSolid as DrumstickBiteIconSolidSharp, DrumstickBiteIconThin as DrumstickBiteIconThinSharp } from "../static/sharp/d.js";
import { DrumstickBiteIconLight as DrumstickBiteIconLightSharpDuotone, DrumstickBiteIconRegular as DrumstickBiteIconRegularSharpDuotone, DrumstickBiteIconSolid as DrumstickBiteIconSolidSharpDuotone, DrumstickBiteIconThin as DrumstickBiteIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DrumstickBiteIconLightClassic,
    "regular": DrumstickBiteIconRegularClassic,
    "solid": DrumstickBiteIconSolidClassic,
    "thin": DrumstickBiteIconThinClassic,
  },
  "duotone": {
    "default": DrumstickBiteIconDefaultDuotone,
    "light": DrumstickBiteIconLightDuotone,
    "regular": DrumstickBiteIconRegularDuotone,
    "thin": DrumstickBiteIconThinDuotone,
  },
  "sharp": {
    "light": DrumstickBiteIconLightSharp,
    "regular": DrumstickBiteIconRegularSharp,
    "solid": DrumstickBiteIconSolidSharp,
    "thin": DrumstickBiteIconThinSharp,
  },
  "sharp-duotone": {
    "light": DrumstickBiteIconLightSharpDuotone,
    "regular": DrumstickBiteIconRegularSharpDuotone,
    "solid": DrumstickBiteIconSolidSharpDuotone,
    "thin": DrumstickBiteIconThinSharpDuotone,
  },
};

export const DrumstickBiteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
