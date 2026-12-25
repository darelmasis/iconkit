import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EyeDropperIconLight as EyeDropperIconLightClassic, EyeDropperIconRegular as EyeDropperIconRegularClassic, EyeDropperIconSolid as EyeDropperIconSolidClassic, EyeDropperIconThin as EyeDropperIconThinClassic } from "../static/classic/e.js";
import { EyeDropperIconDefault as EyeDropperIconDefaultDuotone, EyeDropperIconLight as EyeDropperIconLightDuotone, EyeDropperIconRegular as EyeDropperIconRegularDuotone, EyeDropperIconThin as EyeDropperIconThinDuotone } from "../static/duotone/e.js";
import { EyeDropperIconLight as EyeDropperIconLightSharp, EyeDropperIconRegular as EyeDropperIconRegularSharp, EyeDropperIconSolid as EyeDropperIconSolidSharp, EyeDropperIconThin as EyeDropperIconThinSharp } from "../static/sharp/e.js";
import { EyeDropperIconLight as EyeDropperIconLightSharpDuotone, EyeDropperIconRegular as EyeDropperIconRegularSharpDuotone, EyeDropperIconSolid as EyeDropperIconSolidSharpDuotone, EyeDropperIconThin as EyeDropperIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EyeDropperIconLightClassic,
    "regular": EyeDropperIconRegularClassic,
    "solid": EyeDropperIconSolidClassic,
    "thin": EyeDropperIconThinClassic,
  },
  "duotone": {
    "default": EyeDropperIconDefaultDuotone,
    "light": EyeDropperIconLightDuotone,
    "regular": EyeDropperIconRegularDuotone,
    "thin": EyeDropperIconThinDuotone,
  },
  "sharp": {
    "light": EyeDropperIconLightSharp,
    "regular": EyeDropperIconRegularSharp,
    "solid": EyeDropperIconSolidSharp,
    "thin": EyeDropperIconThinSharp,
  },
  "sharp-duotone": {
    "light": EyeDropperIconLightSharpDuotone,
    "regular": EyeDropperIconRegularSharpDuotone,
    "solid": EyeDropperIconSolidSharpDuotone,
    "thin": EyeDropperIconThinSharpDuotone,
  },
};

export const EyeDropperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
