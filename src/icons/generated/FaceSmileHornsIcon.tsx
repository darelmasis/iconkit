import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileHornsIconLight as FaceSmileHornsIconLightClassic, FaceSmileHornsIconRegular as FaceSmileHornsIconRegularClassic, FaceSmileHornsIconSolid as FaceSmileHornsIconSolidClassic, FaceSmileHornsIconThin as FaceSmileHornsIconThinClassic } from "../static/classic/f.js";
import { FaceSmileHornsIconDefault as FaceSmileHornsIconDefaultDuotone, FaceSmileHornsIconLight as FaceSmileHornsIconLightDuotone, FaceSmileHornsIconRegular as FaceSmileHornsIconRegularDuotone, FaceSmileHornsIconThin as FaceSmileHornsIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileHornsIconLight as FaceSmileHornsIconLightSharp, FaceSmileHornsIconRegular as FaceSmileHornsIconRegularSharp, FaceSmileHornsIconSolid as FaceSmileHornsIconSolidSharp, FaceSmileHornsIconThin as FaceSmileHornsIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileHornsIconLight as FaceSmileHornsIconLightSharpDuotone, FaceSmileHornsIconRegular as FaceSmileHornsIconRegularSharpDuotone, FaceSmileHornsIconSolid as FaceSmileHornsIconSolidSharpDuotone, FaceSmileHornsIconThin as FaceSmileHornsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmileHornsIconLightClassic,
    "regular": FaceSmileHornsIconRegularClassic,
    "solid": FaceSmileHornsIconSolidClassic,
    "thin": FaceSmileHornsIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileHornsIconDefaultDuotone,
    "light": FaceSmileHornsIconLightDuotone,
    "regular": FaceSmileHornsIconRegularDuotone,
    "thin": FaceSmileHornsIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmileHornsIconLightSharp,
    "regular": FaceSmileHornsIconRegularSharp,
    "solid": FaceSmileHornsIconSolidSharp,
    "thin": FaceSmileHornsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileHornsIconLightSharpDuotone,
    "regular": FaceSmileHornsIconRegularSharpDuotone,
    "solid": FaceSmileHornsIconSolidSharpDuotone,
    "thin": FaceSmileHornsIconThinSharpDuotone,
  },
};

export const FaceSmileHornsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
