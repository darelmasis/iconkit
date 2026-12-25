import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceHeadBandageIconLight as FaceHeadBandageIconLightClassic, FaceHeadBandageIconRegular as FaceHeadBandageIconRegularClassic, FaceHeadBandageIconSolid as FaceHeadBandageIconSolidClassic, FaceHeadBandageIconThin as FaceHeadBandageIconThinClassic } from "../static/classic/f.js";
import { FaceHeadBandageIconDefault as FaceHeadBandageIconDefaultDuotone, FaceHeadBandageIconLight as FaceHeadBandageIconLightDuotone, FaceHeadBandageIconRegular as FaceHeadBandageIconRegularDuotone, FaceHeadBandageIconThin as FaceHeadBandageIconThinDuotone } from "../static/duotone/f.js";
import { FaceHeadBandageIconLight as FaceHeadBandageIconLightSharp, FaceHeadBandageIconRegular as FaceHeadBandageIconRegularSharp, FaceHeadBandageIconSolid as FaceHeadBandageIconSolidSharp, FaceHeadBandageIconThin as FaceHeadBandageIconThinSharp } from "../static/sharp/f.js";
import { FaceHeadBandageIconLight as FaceHeadBandageIconLightSharpDuotone, FaceHeadBandageIconRegular as FaceHeadBandageIconRegularSharpDuotone, FaceHeadBandageIconSolid as FaceHeadBandageIconSolidSharpDuotone, FaceHeadBandageIconThin as FaceHeadBandageIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceHeadBandageIconLightClassic,
    "regular": FaceHeadBandageIconRegularClassic,
    "solid": FaceHeadBandageIconSolidClassic,
    "thin": FaceHeadBandageIconThinClassic,
  },
  "duotone": {
    "default": FaceHeadBandageIconDefaultDuotone,
    "light": FaceHeadBandageIconLightDuotone,
    "regular": FaceHeadBandageIconRegularDuotone,
    "thin": FaceHeadBandageIconThinDuotone,
  },
  "sharp": {
    "light": FaceHeadBandageIconLightSharp,
    "regular": FaceHeadBandageIconRegularSharp,
    "solid": FaceHeadBandageIconSolidSharp,
    "thin": FaceHeadBandageIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceHeadBandageIconLightSharpDuotone,
    "regular": FaceHeadBandageIconRegularSharpDuotone,
    "solid": FaceHeadBandageIconSolidSharpDuotone,
    "thin": FaceHeadBandageIconThinSharpDuotone,
  },
};

export const FaceHeadBandageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
