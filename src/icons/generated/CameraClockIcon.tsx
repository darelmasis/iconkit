import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraClockIconLight as CameraClockIconLightClassic, CameraClockIconRegular as CameraClockIconRegularClassic, CameraClockIconSolid as CameraClockIconSolidClassic, CameraClockIconThin as CameraClockIconThinClassic } from "../static/classic/c.js";
import { CameraClockIconDefault as CameraClockIconDefaultDuotone, CameraClockIconLight as CameraClockIconLightDuotone, CameraClockIconRegular as CameraClockIconRegularDuotone, CameraClockIconThin as CameraClockIconThinDuotone } from "../static/duotone/c.js";
import { CameraClockIconLight as CameraClockIconLightSharp, CameraClockIconRegular as CameraClockIconRegularSharp, CameraClockIconSolid as CameraClockIconSolidSharp, CameraClockIconThin as CameraClockIconThinSharp } from "../static/sharp/c.js";
import { CameraClockIconLight as CameraClockIconLightSharpDuotone, CameraClockIconRegular as CameraClockIconRegularSharpDuotone, CameraClockIconSolid as CameraClockIconSolidSharpDuotone, CameraClockIconThin as CameraClockIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraClockIconLightClassic,
    "regular": CameraClockIconRegularClassic,
    "solid": CameraClockIconSolidClassic,
    "thin": CameraClockIconThinClassic,
  },
  "duotone": {
    "default": CameraClockIconDefaultDuotone,
    "light": CameraClockIconLightDuotone,
    "regular": CameraClockIconRegularDuotone,
    "thin": CameraClockIconThinDuotone,
  },
  "sharp": {
    "light": CameraClockIconLightSharp,
    "regular": CameraClockIconRegularSharp,
    "solid": CameraClockIconSolidSharp,
    "thin": CameraClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraClockIconLightSharpDuotone,
    "regular": CameraClockIconRegularSharpDuotone,
    "solid": CameraClockIconSolidSharpDuotone,
    "thin": CameraClockIconThinSharpDuotone,
  },
};

export const CameraClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
