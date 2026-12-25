import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraViewfinderIconLight as CameraViewfinderIconLightClassic, CameraViewfinderIconRegular as CameraViewfinderIconRegularClassic, CameraViewfinderIconSolid as CameraViewfinderIconSolidClassic, CameraViewfinderIconThin as CameraViewfinderIconThinClassic } from "../static/classic/c.js";
import { CameraViewfinderIconDefault as CameraViewfinderIconDefaultDuotone, CameraViewfinderIconLight as CameraViewfinderIconLightDuotone, CameraViewfinderIconRegular as CameraViewfinderIconRegularDuotone, CameraViewfinderIconThin as CameraViewfinderIconThinDuotone } from "../static/duotone/c.js";
import { CameraViewfinderIconLight as CameraViewfinderIconLightSharp, CameraViewfinderIconRegular as CameraViewfinderIconRegularSharp, CameraViewfinderIconSolid as CameraViewfinderIconSolidSharp, CameraViewfinderIconThin as CameraViewfinderIconThinSharp } from "../static/sharp/c.js";
import { CameraViewfinderIconLight as CameraViewfinderIconLightSharpDuotone, CameraViewfinderIconRegular as CameraViewfinderIconRegularSharpDuotone, CameraViewfinderIconSolid as CameraViewfinderIconSolidSharpDuotone, CameraViewfinderIconThin as CameraViewfinderIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraViewfinderIconLightClassic,
    "regular": CameraViewfinderIconRegularClassic,
    "solid": CameraViewfinderIconSolidClassic,
    "thin": CameraViewfinderIconThinClassic,
  },
  "duotone": {
    "default": CameraViewfinderIconDefaultDuotone,
    "light": CameraViewfinderIconLightDuotone,
    "regular": CameraViewfinderIconRegularDuotone,
    "thin": CameraViewfinderIconThinDuotone,
  },
  "sharp": {
    "light": CameraViewfinderIconLightSharp,
    "regular": CameraViewfinderIconRegularSharp,
    "solid": CameraViewfinderIconSolidSharp,
    "thin": CameraViewfinderIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraViewfinderIconLightSharpDuotone,
    "regular": CameraViewfinderIconRegularSharpDuotone,
    "solid": CameraViewfinderIconSolidSharpDuotone,
    "thin": CameraViewfinderIconThinSharpDuotone,
  },
};

export const CameraViewfinderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
