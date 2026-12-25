import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinBeamIconLight as FaceGrinBeamIconLightClassic, FaceGrinBeamIconRegular as FaceGrinBeamIconRegularClassic, FaceGrinBeamIconSolid as FaceGrinBeamIconSolidClassic, FaceGrinBeamIconThin as FaceGrinBeamIconThinClassic } from "../static/classic/f.js";
import { FaceGrinBeamIconDefault as FaceGrinBeamIconDefaultDuotone, FaceGrinBeamIconLight as FaceGrinBeamIconLightDuotone, FaceGrinBeamIconRegular as FaceGrinBeamIconRegularDuotone, FaceGrinBeamIconThin as FaceGrinBeamIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinBeamIconLight as FaceGrinBeamIconLightSharp, FaceGrinBeamIconRegular as FaceGrinBeamIconRegularSharp, FaceGrinBeamIconSolid as FaceGrinBeamIconSolidSharp, FaceGrinBeamIconThin as FaceGrinBeamIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinBeamIconLight as FaceGrinBeamIconLightSharpDuotone, FaceGrinBeamIconRegular as FaceGrinBeamIconRegularSharpDuotone, FaceGrinBeamIconSolid as FaceGrinBeamIconSolidSharpDuotone, FaceGrinBeamIconThin as FaceGrinBeamIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinBeamIconLightClassic,
    "regular": FaceGrinBeamIconRegularClassic,
    "solid": FaceGrinBeamIconSolidClassic,
    "thin": FaceGrinBeamIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinBeamIconDefaultDuotone,
    "light": FaceGrinBeamIconLightDuotone,
    "regular": FaceGrinBeamIconRegularDuotone,
    "thin": FaceGrinBeamIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinBeamIconLightSharp,
    "regular": FaceGrinBeamIconRegularSharp,
    "solid": FaceGrinBeamIconSolidSharp,
    "thin": FaceGrinBeamIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinBeamIconLightSharpDuotone,
    "regular": FaceGrinBeamIconRegularSharpDuotone,
    "solid": FaceGrinBeamIconSolidSharpDuotone,
    "thin": FaceGrinBeamIconThinSharpDuotone,
  },
};

export const FaceGrinBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
