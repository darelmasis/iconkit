import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileBeamIconLight as FaceSmileBeamIconLightClassic, FaceSmileBeamIconRegular as FaceSmileBeamIconRegularClassic, FaceSmileBeamIconSolid as FaceSmileBeamIconSolidClassic, FaceSmileBeamIconThin as FaceSmileBeamIconThinClassic } from "../static/classic/f.js";
import { FaceSmileBeamIconDefault as FaceSmileBeamIconDefaultDuotone, FaceSmileBeamIconLight as FaceSmileBeamIconLightDuotone, FaceSmileBeamIconRegular as FaceSmileBeamIconRegularDuotone, FaceSmileBeamIconThin as FaceSmileBeamIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileBeamIconLight as FaceSmileBeamIconLightSharp, FaceSmileBeamIconRegular as FaceSmileBeamIconRegularSharp, FaceSmileBeamIconSolid as FaceSmileBeamIconSolidSharp, FaceSmileBeamIconThin as FaceSmileBeamIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileBeamIconLight as FaceSmileBeamIconLightSharpDuotone, FaceSmileBeamIconRegular as FaceSmileBeamIconRegularSharpDuotone, FaceSmileBeamIconSolid as FaceSmileBeamIconSolidSharpDuotone, FaceSmileBeamIconThin as FaceSmileBeamIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmileBeamIconLightClassic,
    "regular": FaceSmileBeamIconRegularClassic,
    "solid": FaceSmileBeamIconSolidClassic,
    "thin": FaceSmileBeamIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileBeamIconDefaultDuotone,
    "light": FaceSmileBeamIconLightDuotone,
    "regular": FaceSmileBeamIconRegularDuotone,
    "thin": FaceSmileBeamIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmileBeamIconLightSharp,
    "regular": FaceSmileBeamIconRegularSharp,
    "solid": FaceSmileBeamIconSolidSharp,
    "thin": FaceSmileBeamIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileBeamIconLightSharpDuotone,
    "regular": FaceSmileBeamIconRegularSharpDuotone,
    "solid": FaceSmileBeamIconSolidSharpDuotone,
    "thin": FaceSmileBeamIconThinSharpDuotone,
  },
};

export const FaceSmileBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
