import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraShutterIconLight as CameraShutterIconLightClassic, CameraShutterIconRegular as CameraShutterIconRegularClassic, CameraShutterIconSolid as CameraShutterIconSolidClassic, CameraShutterIconThin as CameraShutterIconThinClassic } from "../static/classic/c.js";
import { CameraShutterIconDefault as CameraShutterIconDefaultDuotone, CameraShutterIconLight as CameraShutterIconLightDuotone, CameraShutterIconRegular as CameraShutterIconRegularDuotone, CameraShutterIconThin as CameraShutterIconThinDuotone } from "../static/duotone/c.js";
import { CameraShutterIconLight as CameraShutterIconLightSharp, CameraShutterIconRegular as CameraShutterIconRegularSharp, CameraShutterIconSolid as CameraShutterIconSolidSharp, CameraShutterIconThin as CameraShutterIconThinSharp } from "../static/sharp/c.js";
import { CameraShutterIconLight as CameraShutterIconLightSharpDuotone, CameraShutterIconRegular as CameraShutterIconRegularSharpDuotone, CameraShutterIconSolid as CameraShutterIconSolidSharpDuotone, CameraShutterIconThin as CameraShutterIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraShutterIconLightClassic,
    "regular": CameraShutterIconRegularClassic,
    "solid": CameraShutterIconSolidClassic,
    "thin": CameraShutterIconThinClassic,
  },
  "duotone": {
    "default": CameraShutterIconDefaultDuotone,
    "light": CameraShutterIconLightDuotone,
    "regular": CameraShutterIconRegularDuotone,
    "thin": CameraShutterIconThinDuotone,
  },
  "sharp": {
    "light": CameraShutterIconLightSharp,
    "regular": CameraShutterIconRegularSharp,
    "solid": CameraShutterIconSolidSharp,
    "thin": CameraShutterIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraShutterIconLightSharpDuotone,
    "regular": CameraShutterIconRegularSharpDuotone,
    "solid": CameraShutterIconSolidSharpDuotone,
    "thin": CameraShutterIconThinSharpDuotone,
  },
};

export const CameraShutterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
