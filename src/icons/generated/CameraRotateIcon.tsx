import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraRotateIconLight as CameraRotateIconLightClassic, CameraRotateIconRegular as CameraRotateIconRegularClassic, CameraRotateIconSolid as CameraRotateIconSolidClassic, CameraRotateIconThin as CameraRotateIconThinClassic } from "../static/classic/c.js";
import { CameraRotateIconDefault as CameraRotateIconDefaultDuotone, CameraRotateIconLight as CameraRotateIconLightDuotone, CameraRotateIconRegular as CameraRotateIconRegularDuotone, CameraRotateIconThin as CameraRotateIconThinDuotone } from "../static/duotone/c.js";
import { CameraRotateIconLight as CameraRotateIconLightSharp, CameraRotateIconRegular as CameraRotateIconRegularSharp, CameraRotateIconSolid as CameraRotateIconSolidSharp, CameraRotateIconThin as CameraRotateIconThinSharp } from "../static/sharp/c.js";
import { CameraRotateIconLight as CameraRotateIconLightSharpDuotone, CameraRotateIconRegular as CameraRotateIconRegularSharpDuotone, CameraRotateIconSolid as CameraRotateIconSolidSharpDuotone, CameraRotateIconThin as CameraRotateIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraRotateIconLightClassic,
    "regular": CameraRotateIconRegularClassic,
    "solid": CameraRotateIconSolidClassic,
    "thin": CameraRotateIconThinClassic,
  },
  "duotone": {
    "default": CameraRotateIconDefaultDuotone,
    "light": CameraRotateIconLightDuotone,
    "regular": CameraRotateIconRegularDuotone,
    "thin": CameraRotateIconThinDuotone,
  },
  "sharp": {
    "light": CameraRotateIconLightSharp,
    "regular": CameraRotateIconRegularSharp,
    "solid": CameraRotateIconSolidSharp,
    "thin": CameraRotateIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraRotateIconLightSharpDuotone,
    "regular": CameraRotateIconRegularSharpDuotone,
    "solid": CameraRotateIconSolidSharpDuotone,
    "thin": CameraRotateIconThinSharpDuotone,
  },
};

export const CameraRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
