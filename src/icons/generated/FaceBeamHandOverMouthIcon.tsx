import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceBeamHandOverMouthIconLight as FaceBeamHandOverMouthIconLightClassic, FaceBeamHandOverMouthIconRegular as FaceBeamHandOverMouthIconRegularClassic, FaceBeamHandOverMouthIconSolid as FaceBeamHandOverMouthIconSolidClassic, FaceBeamHandOverMouthIconThin as FaceBeamHandOverMouthIconThinClassic } from "../static/classic/f.js";
import { FaceBeamHandOverMouthIconDefault as FaceBeamHandOverMouthIconDefaultDuotone, FaceBeamHandOverMouthIconLight as FaceBeamHandOverMouthIconLightDuotone, FaceBeamHandOverMouthIconRegular as FaceBeamHandOverMouthIconRegularDuotone, FaceBeamHandOverMouthIconThin as FaceBeamHandOverMouthIconThinDuotone } from "../static/duotone/f.js";
import { FaceBeamHandOverMouthIconLight as FaceBeamHandOverMouthIconLightSharp, FaceBeamHandOverMouthIconRegular as FaceBeamHandOverMouthIconRegularSharp, FaceBeamHandOverMouthIconSolid as FaceBeamHandOverMouthIconSolidSharp, FaceBeamHandOverMouthIconThin as FaceBeamHandOverMouthIconThinSharp } from "../static/sharp/f.js";
import { FaceBeamHandOverMouthIconLight as FaceBeamHandOverMouthIconLightSharpDuotone, FaceBeamHandOverMouthIconRegular as FaceBeamHandOverMouthIconRegularSharpDuotone, FaceBeamHandOverMouthIconSolid as FaceBeamHandOverMouthIconSolidSharpDuotone, FaceBeamHandOverMouthIconThin as FaceBeamHandOverMouthIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceBeamHandOverMouthIconLightClassic,
    "regular": FaceBeamHandOverMouthIconRegularClassic,
    "solid": FaceBeamHandOverMouthIconSolidClassic,
    "thin": FaceBeamHandOverMouthIconThinClassic,
  },
  "duotone": {
    "default": FaceBeamHandOverMouthIconDefaultDuotone,
    "light": FaceBeamHandOverMouthIconLightDuotone,
    "regular": FaceBeamHandOverMouthIconRegularDuotone,
    "thin": FaceBeamHandOverMouthIconThinDuotone,
  },
  "sharp": {
    "light": FaceBeamHandOverMouthIconLightSharp,
    "regular": FaceBeamHandOverMouthIconRegularSharp,
    "solid": FaceBeamHandOverMouthIconSolidSharp,
    "thin": FaceBeamHandOverMouthIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceBeamHandOverMouthIconLightSharpDuotone,
    "regular": FaceBeamHandOverMouthIconRegularSharpDuotone,
    "solid": FaceBeamHandOverMouthIconSolidSharpDuotone,
    "thin": FaceBeamHandOverMouthIconThinSharpDuotone,
  },
};

export const FaceBeamHandOverMouthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
