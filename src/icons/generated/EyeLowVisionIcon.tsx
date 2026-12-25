import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EyeLowVisionIconLight as EyeLowVisionIconLightClassic, EyeLowVisionIconRegular as EyeLowVisionIconRegularClassic, EyeLowVisionIconSolid as EyeLowVisionIconSolidClassic, EyeLowVisionIconThin as EyeLowVisionIconThinClassic } from "../static/classic/e.js";
import { EyeLowVisionIconDefault as EyeLowVisionIconDefaultDuotone, EyeLowVisionIconLight as EyeLowVisionIconLightDuotone, EyeLowVisionIconRegular as EyeLowVisionIconRegularDuotone, EyeLowVisionIconThin as EyeLowVisionIconThinDuotone } from "../static/duotone/e.js";
import { EyeLowVisionIconLight as EyeLowVisionIconLightSharp, EyeLowVisionIconRegular as EyeLowVisionIconRegularSharp, EyeLowVisionIconSolid as EyeLowVisionIconSolidSharp, EyeLowVisionIconThin as EyeLowVisionIconThinSharp } from "../static/sharp/e.js";
import { EyeLowVisionIconLight as EyeLowVisionIconLightSharpDuotone, EyeLowVisionIconRegular as EyeLowVisionIconRegularSharpDuotone, EyeLowVisionIconSolid as EyeLowVisionIconSolidSharpDuotone, EyeLowVisionIconThin as EyeLowVisionIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EyeLowVisionIconLightClassic,
    "regular": EyeLowVisionIconRegularClassic,
    "solid": EyeLowVisionIconSolidClassic,
    "thin": EyeLowVisionIconThinClassic,
  },
  "duotone": {
    "default": EyeLowVisionIconDefaultDuotone,
    "light": EyeLowVisionIconLightDuotone,
    "regular": EyeLowVisionIconRegularDuotone,
    "thin": EyeLowVisionIconThinDuotone,
  },
  "sharp": {
    "light": EyeLowVisionIconLightSharp,
    "regular": EyeLowVisionIconRegularSharp,
    "solid": EyeLowVisionIconSolidSharp,
    "thin": EyeLowVisionIconThinSharp,
  },
  "sharp-duotone": {
    "light": EyeLowVisionIconLightSharpDuotone,
    "regular": EyeLowVisionIconRegularSharpDuotone,
    "solid": EyeLowVisionIconSolidSharpDuotone,
    "thin": EyeLowVisionIconThinSharpDuotone,
  },
};

export const EyeLowVisionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
