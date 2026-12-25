import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceNauseatedIconLight as FaceNauseatedIconLightClassic, FaceNauseatedIconRegular as FaceNauseatedIconRegularClassic, FaceNauseatedIconSolid as FaceNauseatedIconSolidClassic, FaceNauseatedIconThin as FaceNauseatedIconThinClassic } from "../static/classic/f.js";
import { FaceNauseatedIconDefault as FaceNauseatedIconDefaultDuotone, FaceNauseatedIconLight as FaceNauseatedIconLightDuotone, FaceNauseatedIconRegular as FaceNauseatedIconRegularDuotone, FaceNauseatedIconThin as FaceNauseatedIconThinDuotone } from "../static/duotone/f.js";
import { FaceNauseatedIconLight as FaceNauseatedIconLightSharp, FaceNauseatedIconRegular as FaceNauseatedIconRegularSharp, FaceNauseatedIconSolid as FaceNauseatedIconSolidSharp, FaceNauseatedIconThin as FaceNauseatedIconThinSharp } from "../static/sharp/f.js";
import { FaceNauseatedIconLight as FaceNauseatedIconLightSharpDuotone, FaceNauseatedIconRegular as FaceNauseatedIconRegularSharpDuotone, FaceNauseatedIconSolid as FaceNauseatedIconSolidSharpDuotone, FaceNauseatedIconThin as FaceNauseatedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceNauseatedIconLightClassic,
    "regular": FaceNauseatedIconRegularClassic,
    "solid": FaceNauseatedIconSolidClassic,
    "thin": FaceNauseatedIconThinClassic,
  },
  "duotone": {
    "default": FaceNauseatedIconDefaultDuotone,
    "light": FaceNauseatedIconLightDuotone,
    "regular": FaceNauseatedIconRegularDuotone,
    "thin": FaceNauseatedIconThinDuotone,
  },
  "sharp": {
    "light": FaceNauseatedIconLightSharp,
    "regular": FaceNauseatedIconRegularSharp,
    "solid": FaceNauseatedIconSolidSharp,
    "thin": FaceNauseatedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceNauseatedIconLightSharpDuotone,
    "regular": FaceNauseatedIconRegularSharpDuotone,
    "solid": FaceNauseatedIconSolidSharpDuotone,
    "thin": FaceNauseatedIconThinSharpDuotone,
  },
};

export const FaceNauseatedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
