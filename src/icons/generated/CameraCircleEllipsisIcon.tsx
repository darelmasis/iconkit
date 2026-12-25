import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraCircleEllipsisIconLight as CameraCircleEllipsisIconLightClassic, CameraCircleEllipsisIconRegular as CameraCircleEllipsisIconRegularClassic, CameraCircleEllipsisIconSolid as CameraCircleEllipsisIconSolidClassic, CameraCircleEllipsisIconThin as CameraCircleEllipsisIconThinClassic } from "../static/classic/c.js";
import { CameraCircleEllipsisIconDefault as CameraCircleEllipsisIconDefaultDuotone, CameraCircleEllipsisIconLight as CameraCircleEllipsisIconLightDuotone, CameraCircleEllipsisIconRegular as CameraCircleEllipsisIconRegularDuotone, CameraCircleEllipsisIconThin as CameraCircleEllipsisIconThinDuotone } from "../static/duotone/c.js";
import { CameraCircleEllipsisIconLight as CameraCircleEllipsisIconLightSharp, CameraCircleEllipsisIconRegular as CameraCircleEllipsisIconRegularSharp, CameraCircleEllipsisIconSolid as CameraCircleEllipsisIconSolidSharp, CameraCircleEllipsisIconThin as CameraCircleEllipsisIconThinSharp } from "../static/sharp/c.js";
import { CameraCircleEllipsisIconLight as CameraCircleEllipsisIconLightSharpDuotone, CameraCircleEllipsisIconRegular as CameraCircleEllipsisIconRegularSharpDuotone, CameraCircleEllipsisIconSolid as CameraCircleEllipsisIconSolidSharpDuotone, CameraCircleEllipsisIconThin as CameraCircleEllipsisIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraCircleEllipsisIconLightClassic,
    "regular": CameraCircleEllipsisIconRegularClassic,
    "solid": CameraCircleEllipsisIconSolidClassic,
    "thin": CameraCircleEllipsisIconThinClassic,
  },
  "duotone": {
    "default": CameraCircleEllipsisIconDefaultDuotone,
    "light": CameraCircleEllipsisIconLightDuotone,
    "regular": CameraCircleEllipsisIconRegularDuotone,
    "thin": CameraCircleEllipsisIconThinDuotone,
  },
  "sharp": {
    "light": CameraCircleEllipsisIconLightSharp,
    "regular": CameraCircleEllipsisIconRegularSharp,
    "solid": CameraCircleEllipsisIconSolidSharp,
    "thin": CameraCircleEllipsisIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraCircleEllipsisIconLightSharpDuotone,
    "regular": CameraCircleEllipsisIconRegularSharpDuotone,
    "solid": CameraCircleEllipsisIconSolidSharpDuotone,
    "thin": CameraCircleEllipsisIconThinSharpDuotone,
  },
};

export const CameraCircleEllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
