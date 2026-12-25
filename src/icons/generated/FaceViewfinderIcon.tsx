import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceViewfinderIconLight as FaceViewfinderIconLightClassic, FaceViewfinderIconRegular as FaceViewfinderIconRegularClassic, FaceViewfinderIconSolid as FaceViewfinderIconSolidClassic, FaceViewfinderIconThin as FaceViewfinderIconThinClassic } from "../static/classic/f.js";
import { FaceViewfinderIconDefault as FaceViewfinderIconDefaultDuotone, FaceViewfinderIconLight as FaceViewfinderIconLightDuotone, FaceViewfinderIconRegular as FaceViewfinderIconRegularDuotone, FaceViewfinderIconThin as FaceViewfinderIconThinDuotone } from "../static/duotone/f.js";
import { FaceViewfinderIconLight as FaceViewfinderIconLightSharp, FaceViewfinderIconRegular as FaceViewfinderIconRegularSharp, FaceViewfinderIconSolid as FaceViewfinderIconSolidSharp, FaceViewfinderIconThin as FaceViewfinderIconThinSharp } from "../static/sharp/f.js";
import { FaceViewfinderIconLight as FaceViewfinderIconLightSharpDuotone, FaceViewfinderIconRegular as FaceViewfinderIconRegularSharpDuotone, FaceViewfinderIconSolid as FaceViewfinderIconSolidSharpDuotone, FaceViewfinderIconThin as FaceViewfinderIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceViewfinderIconLightClassic,
    "regular": FaceViewfinderIconRegularClassic,
    "solid": FaceViewfinderIconSolidClassic,
    "thin": FaceViewfinderIconThinClassic,
  },
  "duotone": {
    "default": FaceViewfinderIconDefaultDuotone,
    "light": FaceViewfinderIconLightDuotone,
    "regular": FaceViewfinderIconRegularDuotone,
    "thin": FaceViewfinderIconThinDuotone,
  },
  "sharp": {
    "light": FaceViewfinderIconLightSharp,
    "regular": FaceViewfinderIconRegularSharp,
    "solid": FaceViewfinderIconSolidSharp,
    "thin": FaceViewfinderIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceViewfinderIconLightSharpDuotone,
    "regular": FaceViewfinderIconRegularSharpDuotone,
    "solid": FaceViewfinderIconSolidSharpDuotone,
    "thin": FaceViewfinderIconThinSharpDuotone,
  },
};

export const FaceViewfinderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
