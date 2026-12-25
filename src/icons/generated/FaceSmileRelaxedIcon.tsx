import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileRelaxedIconLight as FaceSmileRelaxedIconLightClassic, FaceSmileRelaxedIconRegular as FaceSmileRelaxedIconRegularClassic, FaceSmileRelaxedIconSolid as FaceSmileRelaxedIconSolidClassic, FaceSmileRelaxedIconThin as FaceSmileRelaxedIconThinClassic } from "../static/classic/f.js";
import { FaceSmileRelaxedIconDefault as FaceSmileRelaxedIconDefaultDuotone, FaceSmileRelaxedIconLight as FaceSmileRelaxedIconLightDuotone, FaceSmileRelaxedIconRegular as FaceSmileRelaxedIconRegularDuotone, FaceSmileRelaxedIconThin as FaceSmileRelaxedIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileRelaxedIconLight as FaceSmileRelaxedIconLightSharp, FaceSmileRelaxedIconRegular as FaceSmileRelaxedIconRegularSharp, FaceSmileRelaxedIconSolid as FaceSmileRelaxedIconSolidSharp, FaceSmileRelaxedIconThin as FaceSmileRelaxedIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileRelaxedIconLight as FaceSmileRelaxedIconLightSharpDuotone, FaceSmileRelaxedIconRegular as FaceSmileRelaxedIconRegularSharpDuotone, FaceSmileRelaxedIconSolid as FaceSmileRelaxedIconSolidSharpDuotone, FaceSmileRelaxedIconThin as FaceSmileRelaxedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmileRelaxedIconLightClassic,
    "regular": FaceSmileRelaxedIconRegularClassic,
    "solid": FaceSmileRelaxedIconSolidClassic,
    "thin": FaceSmileRelaxedIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileRelaxedIconDefaultDuotone,
    "light": FaceSmileRelaxedIconLightDuotone,
    "regular": FaceSmileRelaxedIconRegularDuotone,
    "thin": FaceSmileRelaxedIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmileRelaxedIconLightSharp,
    "regular": FaceSmileRelaxedIconRegularSharp,
    "solid": FaceSmileRelaxedIconSolidSharp,
    "thin": FaceSmileRelaxedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileRelaxedIconLightSharpDuotone,
    "regular": FaceSmileRelaxedIconRegularSharpDuotone,
    "solid": FaceSmileRelaxedIconSolidSharpDuotone,
    "thin": FaceSmileRelaxedIconThinSharpDuotone,
  },
};

export const FaceSmileRelaxedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
