import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceRaisedEyebrowIconLight as FaceRaisedEyebrowIconLightClassic, FaceRaisedEyebrowIconRegular as FaceRaisedEyebrowIconRegularClassic, FaceRaisedEyebrowIconSolid as FaceRaisedEyebrowIconSolidClassic, FaceRaisedEyebrowIconThin as FaceRaisedEyebrowIconThinClassic } from "../static/classic/f.js";
import { FaceRaisedEyebrowIconDefault as FaceRaisedEyebrowIconDefaultDuotone, FaceRaisedEyebrowIconLight as FaceRaisedEyebrowIconLightDuotone, FaceRaisedEyebrowIconRegular as FaceRaisedEyebrowIconRegularDuotone, FaceRaisedEyebrowIconThin as FaceRaisedEyebrowIconThinDuotone } from "../static/duotone/f.js";
import { FaceRaisedEyebrowIconLight as FaceRaisedEyebrowIconLightSharp, FaceRaisedEyebrowIconRegular as FaceRaisedEyebrowIconRegularSharp, FaceRaisedEyebrowIconSolid as FaceRaisedEyebrowIconSolidSharp, FaceRaisedEyebrowIconThin as FaceRaisedEyebrowIconThinSharp } from "../static/sharp/f.js";
import { FaceRaisedEyebrowIconLight as FaceRaisedEyebrowIconLightSharpDuotone, FaceRaisedEyebrowIconRegular as FaceRaisedEyebrowIconRegularSharpDuotone, FaceRaisedEyebrowIconSolid as FaceRaisedEyebrowIconSolidSharpDuotone, FaceRaisedEyebrowIconThin as FaceRaisedEyebrowIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceRaisedEyebrowIconLightClassic,
    "regular": FaceRaisedEyebrowIconRegularClassic,
    "solid": FaceRaisedEyebrowIconSolidClassic,
    "thin": FaceRaisedEyebrowIconThinClassic,
  },
  "duotone": {
    "default": FaceRaisedEyebrowIconDefaultDuotone,
    "light": FaceRaisedEyebrowIconLightDuotone,
    "regular": FaceRaisedEyebrowIconRegularDuotone,
    "thin": FaceRaisedEyebrowIconThinDuotone,
  },
  "sharp": {
    "light": FaceRaisedEyebrowIconLightSharp,
    "regular": FaceRaisedEyebrowIconRegularSharp,
    "solid": FaceRaisedEyebrowIconSolidSharp,
    "thin": FaceRaisedEyebrowIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceRaisedEyebrowIconLightSharpDuotone,
    "regular": FaceRaisedEyebrowIconRegularSharpDuotone,
    "solid": FaceRaisedEyebrowIconSolidSharpDuotone,
    "thin": FaceRaisedEyebrowIconThinSharpDuotone,
  },
};

export const FaceRaisedEyebrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
