import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceRollingEyesIconLight as FaceRollingEyesIconLightClassic, FaceRollingEyesIconRegular as FaceRollingEyesIconRegularClassic, FaceRollingEyesIconSolid as FaceRollingEyesIconSolidClassic, FaceRollingEyesIconThin as FaceRollingEyesIconThinClassic } from "../static/classic/f.js";
import { FaceRollingEyesIconDefault as FaceRollingEyesIconDefaultDuotone, FaceRollingEyesIconLight as FaceRollingEyesIconLightDuotone, FaceRollingEyesIconRegular as FaceRollingEyesIconRegularDuotone, FaceRollingEyesIconThin as FaceRollingEyesIconThinDuotone } from "../static/duotone/f.js";
import { FaceRollingEyesIconLight as FaceRollingEyesIconLightSharp, FaceRollingEyesIconRegular as FaceRollingEyesIconRegularSharp, FaceRollingEyesIconSolid as FaceRollingEyesIconSolidSharp, FaceRollingEyesIconThin as FaceRollingEyesIconThinSharp } from "../static/sharp/f.js";
import { FaceRollingEyesIconLight as FaceRollingEyesIconLightSharpDuotone, FaceRollingEyesIconRegular as FaceRollingEyesIconRegularSharpDuotone, FaceRollingEyesIconSolid as FaceRollingEyesIconSolidSharpDuotone, FaceRollingEyesIconThin as FaceRollingEyesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceRollingEyesIconLightClassic,
    "regular": FaceRollingEyesIconRegularClassic,
    "solid": FaceRollingEyesIconSolidClassic,
    "thin": FaceRollingEyesIconThinClassic,
  },
  "duotone": {
    "default": FaceRollingEyesIconDefaultDuotone,
    "light": FaceRollingEyesIconLightDuotone,
    "regular": FaceRollingEyesIconRegularDuotone,
    "thin": FaceRollingEyesIconThinDuotone,
  },
  "sharp": {
    "light": FaceRollingEyesIconLightSharp,
    "regular": FaceRollingEyesIconRegularSharp,
    "solid": FaceRollingEyesIconSolidSharp,
    "thin": FaceRollingEyesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceRollingEyesIconLightSharpDuotone,
    "regular": FaceRollingEyesIconRegularSharpDuotone,
    "solid": FaceRollingEyesIconSolidSharpDuotone,
    "thin": FaceRollingEyesIconThinSharpDuotone,
  },
};

export const FaceRollingEyesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
