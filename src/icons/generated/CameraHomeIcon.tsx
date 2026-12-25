import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraHomeIconLight as CameraHomeIconLightClassic, CameraHomeIconRegular as CameraHomeIconRegularClassic, CameraHomeIconSolid as CameraHomeIconSolidClassic, CameraHomeIconThin as CameraHomeIconThinClassic } from "../static/classic/c.js";
import { CameraHomeIconDefault as CameraHomeIconDefaultDuotone, CameraHomeIconLight as CameraHomeIconLightDuotone, CameraHomeIconRegular as CameraHomeIconRegularDuotone, CameraHomeIconThin as CameraHomeIconThinDuotone } from "../static/duotone/c.js";
import { CameraHomeIconLight as CameraHomeIconLightSharp, CameraHomeIconRegular as CameraHomeIconRegularSharp, CameraHomeIconSolid as CameraHomeIconSolidSharp, CameraHomeIconThin as CameraHomeIconThinSharp } from "../static/sharp/c.js";
import { CameraHomeIconLight as CameraHomeIconLightSharpDuotone, CameraHomeIconRegular as CameraHomeIconRegularSharpDuotone, CameraHomeIconSolid as CameraHomeIconSolidSharpDuotone, CameraHomeIconThin as CameraHomeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraHomeIconLightClassic,
    "regular": CameraHomeIconRegularClassic,
    "solid": CameraHomeIconSolidClassic,
    "thin": CameraHomeIconThinClassic,
  },
  "duotone": {
    "default": CameraHomeIconDefaultDuotone,
    "light": CameraHomeIconLightDuotone,
    "regular": CameraHomeIconRegularDuotone,
    "thin": CameraHomeIconThinDuotone,
  },
  "sharp": {
    "light": CameraHomeIconLightSharp,
    "regular": CameraHomeIconRegularSharp,
    "solid": CameraHomeIconSolidSharp,
    "thin": CameraHomeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraHomeIconLightSharpDuotone,
    "regular": CameraHomeIconRegularSharpDuotone,
    "solid": CameraHomeIconSolidSharpDuotone,
    "thin": CameraHomeIconThinSharpDuotone,
  },
};

export const CameraHomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
