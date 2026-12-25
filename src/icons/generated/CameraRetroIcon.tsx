import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraRetroIconLight as CameraRetroIconLightClassic, CameraRetroIconRegular as CameraRetroIconRegularClassic, CameraRetroIconSolid as CameraRetroIconSolidClassic, CameraRetroIconThin as CameraRetroIconThinClassic } from "../static/classic/c.js";
import { CameraRetroIconDefault as CameraRetroIconDefaultDuotone, CameraRetroIconLight as CameraRetroIconLightDuotone, CameraRetroIconRegular as CameraRetroIconRegularDuotone, CameraRetroIconThin as CameraRetroIconThinDuotone } from "../static/duotone/c.js";
import { CameraRetroIconLight as CameraRetroIconLightSharp, CameraRetroIconRegular as CameraRetroIconRegularSharp, CameraRetroIconSolid as CameraRetroIconSolidSharp, CameraRetroIconThin as CameraRetroIconThinSharp } from "../static/sharp/c.js";
import { CameraRetroIconLight as CameraRetroIconLightSharpDuotone, CameraRetroIconRegular as CameraRetroIconRegularSharpDuotone, CameraRetroIconSolid as CameraRetroIconSolidSharpDuotone, CameraRetroIconThin as CameraRetroIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraRetroIconLightClassic,
    "regular": CameraRetroIconRegularClassic,
    "solid": CameraRetroIconSolidClassic,
    "thin": CameraRetroIconThinClassic,
  },
  "duotone": {
    "default": CameraRetroIconDefaultDuotone,
    "light": CameraRetroIconLightDuotone,
    "regular": CameraRetroIconRegularDuotone,
    "thin": CameraRetroIconThinDuotone,
  },
  "sharp": {
    "light": CameraRetroIconLightSharp,
    "regular": CameraRetroIconRegularSharp,
    "solid": CameraRetroIconSolidSharp,
    "thin": CameraRetroIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraRetroIconLightSharpDuotone,
    "regular": CameraRetroIconRegularSharpDuotone,
    "solid": CameraRetroIconSolidSharpDuotone,
    "thin": CameraRetroIconThinSharpDuotone,
  },
};

export const CameraRetroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
