import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceKissBeamIconLight as FaceKissBeamIconLightClassic, FaceKissBeamIconRegular as FaceKissBeamIconRegularClassic, FaceKissBeamIconSolid as FaceKissBeamIconSolidClassic, FaceKissBeamIconThin as FaceKissBeamIconThinClassic } from "../static/classic/f.js";
import { FaceKissBeamIconDefault as FaceKissBeamIconDefaultDuotone, FaceKissBeamIconLight as FaceKissBeamIconLightDuotone, FaceKissBeamIconRegular as FaceKissBeamIconRegularDuotone, FaceKissBeamIconThin as FaceKissBeamIconThinDuotone } from "../static/duotone/f.js";
import { FaceKissBeamIconLight as FaceKissBeamIconLightSharp, FaceKissBeamIconRegular as FaceKissBeamIconRegularSharp, FaceKissBeamIconSolid as FaceKissBeamIconSolidSharp, FaceKissBeamIconThin as FaceKissBeamIconThinSharp } from "../static/sharp/f.js";
import { FaceKissBeamIconLight as FaceKissBeamIconLightSharpDuotone, FaceKissBeamIconRegular as FaceKissBeamIconRegularSharpDuotone, FaceKissBeamIconSolid as FaceKissBeamIconSolidSharpDuotone, FaceKissBeamIconThin as FaceKissBeamIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceKissBeamIconLightClassic,
    "regular": FaceKissBeamIconRegularClassic,
    "solid": FaceKissBeamIconSolidClassic,
    "thin": FaceKissBeamIconThinClassic,
  },
  "duotone": {
    "default": FaceKissBeamIconDefaultDuotone,
    "light": FaceKissBeamIconLightDuotone,
    "regular": FaceKissBeamIconRegularDuotone,
    "thin": FaceKissBeamIconThinDuotone,
  },
  "sharp": {
    "light": FaceKissBeamIconLightSharp,
    "regular": FaceKissBeamIconRegularSharp,
    "solid": FaceKissBeamIconSolidSharp,
    "thin": FaceKissBeamIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceKissBeamIconLightSharpDuotone,
    "regular": FaceKissBeamIconRegularSharpDuotone,
    "solid": FaceKissBeamIconSolidSharpDuotone,
    "thin": FaceKissBeamIconThinSharpDuotone,
  },
};

export const FaceKissBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
