import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DrumstickIconLight as DrumstickIconLightClassic, DrumstickIconRegular as DrumstickIconRegularClassic, DrumstickIconSolid as DrumstickIconSolidClassic, DrumstickIconThin as DrumstickIconThinClassic } from "../static/classic/d.js";
import { DrumstickIconDefault as DrumstickIconDefaultDuotone, DrumstickIconLight as DrumstickIconLightDuotone, DrumstickIconRegular as DrumstickIconRegularDuotone, DrumstickIconThin as DrumstickIconThinDuotone } from "../static/duotone/d.js";
import { DrumstickIconLight as DrumstickIconLightSharp, DrumstickIconRegular as DrumstickIconRegularSharp, DrumstickIconSolid as DrumstickIconSolidSharp, DrumstickIconThin as DrumstickIconThinSharp } from "../static/sharp/d.js";
import { DrumstickIconLight as DrumstickIconLightSharpDuotone, DrumstickIconRegular as DrumstickIconRegularSharpDuotone, DrumstickIconSolid as DrumstickIconSolidSharpDuotone, DrumstickIconThin as DrumstickIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DrumstickIconLightClassic,
    "regular": DrumstickIconRegularClassic,
    "solid": DrumstickIconSolidClassic,
    "thin": DrumstickIconThinClassic,
  },
  "duotone": {
    "default": DrumstickIconDefaultDuotone,
    "light": DrumstickIconLightDuotone,
    "regular": DrumstickIconRegularDuotone,
    "thin": DrumstickIconThinDuotone,
  },
  "sharp": {
    "light": DrumstickIconLightSharp,
    "regular": DrumstickIconRegularSharp,
    "solid": DrumstickIconSolidSharp,
    "thin": DrumstickIconThinSharp,
  },
  "sharp-duotone": {
    "light": DrumstickIconLightSharpDuotone,
    "regular": DrumstickIconRegularSharpDuotone,
    "solid": DrumstickIconSolidSharpDuotone,
    "thin": DrumstickIconThinSharpDuotone,
  },
};

export const DrumstickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
