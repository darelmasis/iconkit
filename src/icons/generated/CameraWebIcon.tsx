import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraWebIconLight as CameraWebIconLightClassic, CameraWebIconRegular as CameraWebIconRegularClassic, CameraWebIconSolid as CameraWebIconSolidClassic, CameraWebIconThin as CameraWebIconThinClassic } from "../static/classic/c.js";
import { CameraWebIconDefault as CameraWebIconDefaultDuotone, CameraWebIconLight as CameraWebIconLightDuotone, CameraWebIconRegular as CameraWebIconRegularDuotone, CameraWebIconThin as CameraWebIconThinDuotone } from "../static/duotone/c.js";
import { CameraWebIconLight as CameraWebIconLightSharp, CameraWebIconRegular as CameraWebIconRegularSharp, CameraWebIconSolid as CameraWebIconSolidSharp, CameraWebIconThin as CameraWebIconThinSharp } from "../static/sharp/c.js";
import { CameraWebIconLight as CameraWebIconLightSharpDuotone, CameraWebIconRegular as CameraWebIconRegularSharpDuotone, CameraWebIconSolid as CameraWebIconSolidSharpDuotone, CameraWebIconThin as CameraWebIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraWebIconLightClassic,
    "regular": CameraWebIconRegularClassic,
    "solid": CameraWebIconSolidClassic,
    "thin": CameraWebIconThinClassic,
  },
  "duotone": {
    "default": CameraWebIconDefaultDuotone,
    "light": CameraWebIconLightDuotone,
    "regular": CameraWebIconRegularDuotone,
    "thin": CameraWebIconThinDuotone,
  },
  "sharp": {
    "light": CameraWebIconLightSharp,
    "regular": CameraWebIconRegularSharp,
    "solid": CameraWebIconSolidSharp,
    "thin": CameraWebIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraWebIconLightSharpDuotone,
    "regular": CameraWebIconRegularSharpDuotone,
    "solid": CameraWebIconSolidSharpDuotone,
    "thin": CameraWebIconThinSharpDuotone,
  },
};

export const CameraWebIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
