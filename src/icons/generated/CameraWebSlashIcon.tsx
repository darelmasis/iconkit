import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraWebSlashIconLight as CameraWebSlashIconLightClassic, CameraWebSlashIconRegular as CameraWebSlashIconRegularClassic, CameraWebSlashIconSolid as CameraWebSlashIconSolidClassic, CameraWebSlashIconThin as CameraWebSlashIconThinClassic } from "../static/classic/c.js";
import { CameraWebSlashIconDefault as CameraWebSlashIconDefaultDuotone, CameraWebSlashIconLight as CameraWebSlashIconLightDuotone, CameraWebSlashIconRegular as CameraWebSlashIconRegularDuotone, CameraWebSlashIconThin as CameraWebSlashIconThinDuotone } from "../static/duotone/c.js";
import { CameraWebSlashIconLight as CameraWebSlashIconLightSharp, CameraWebSlashIconRegular as CameraWebSlashIconRegularSharp, CameraWebSlashIconSolid as CameraWebSlashIconSolidSharp, CameraWebSlashIconThin as CameraWebSlashIconThinSharp } from "../static/sharp/c.js";
import { CameraWebSlashIconLight as CameraWebSlashIconLightSharpDuotone, CameraWebSlashIconRegular as CameraWebSlashIconRegularSharpDuotone, CameraWebSlashIconSolid as CameraWebSlashIconSolidSharpDuotone, CameraWebSlashIconThin as CameraWebSlashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraWebSlashIconLightClassic,
    "regular": CameraWebSlashIconRegularClassic,
    "solid": CameraWebSlashIconSolidClassic,
    "thin": CameraWebSlashIconThinClassic,
  },
  "duotone": {
    "default": CameraWebSlashIconDefaultDuotone,
    "light": CameraWebSlashIconLightDuotone,
    "regular": CameraWebSlashIconRegularDuotone,
    "thin": CameraWebSlashIconThinDuotone,
  },
  "sharp": {
    "light": CameraWebSlashIconLightSharp,
    "regular": CameraWebSlashIconRegularSharp,
    "solid": CameraWebSlashIconSolidSharp,
    "thin": CameraWebSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraWebSlashIconLightSharpDuotone,
    "regular": CameraWebSlashIconRegularSharpDuotone,
    "solid": CameraWebSlashIconSolidSharpDuotone,
    "thin": CameraWebSlashIconThinSharpDuotone,
  },
};

export const CameraWebSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
