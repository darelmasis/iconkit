import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSpiralEyesIconLight as FaceSpiralEyesIconLightClassic, FaceSpiralEyesIconRegular as FaceSpiralEyesIconRegularClassic, FaceSpiralEyesIconSolid as FaceSpiralEyesIconSolidClassic, FaceSpiralEyesIconThin as FaceSpiralEyesIconThinClassic } from "../static/classic/f.js";
import { FaceSpiralEyesIconDefault as FaceSpiralEyesIconDefaultDuotone, FaceSpiralEyesIconLight as FaceSpiralEyesIconLightDuotone, FaceSpiralEyesIconRegular as FaceSpiralEyesIconRegularDuotone, FaceSpiralEyesIconThin as FaceSpiralEyesIconThinDuotone } from "../static/duotone/f.js";
import { FaceSpiralEyesIconLight as FaceSpiralEyesIconLightSharp, FaceSpiralEyesIconRegular as FaceSpiralEyesIconRegularSharp, FaceSpiralEyesIconSolid as FaceSpiralEyesIconSolidSharp, FaceSpiralEyesIconThin as FaceSpiralEyesIconThinSharp } from "../static/sharp/f.js";
import { FaceSpiralEyesIconLight as FaceSpiralEyesIconLightSharpDuotone, FaceSpiralEyesIconRegular as FaceSpiralEyesIconRegularSharpDuotone, FaceSpiralEyesIconSolid as FaceSpiralEyesIconSolidSharpDuotone, FaceSpiralEyesIconThin as FaceSpiralEyesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSpiralEyesIconLightClassic,
    "regular": FaceSpiralEyesIconRegularClassic,
    "solid": FaceSpiralEyesIconSolidClassic,
    "thin": FaceSpiralEyesIconThinClassic,
  },
  "duotone": {
    "default": FaceSpiralEyesIconDefaultDuotone,
    "light": FaceSpiralEyesIconLightDuotone,
    "regular": FaceSpiralEyesIconRegularDuotone,
    "thin": FaceSpiralEyesIconThinDuotone,
  },
  "sharp": {
    "light": FaceSpiralEyesIconLightSharp,
    "regular": FaceSpiralEyesIconRegularSharp,
    "solid": FaceSpiralEyesIconSolidSharp,
    "thin": FaceSpiralEyesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSpiralEyesIconLightSharpDuotone,
    "regular": FaceSpiralEyesIconRegularSharpDuotone,
    "solid": FaceSpiralEyesIconSolidSharpDuotone,
    "thin": FaceSpiralEyesIconThinSharpDuotone,
  },
};

export const FaceSpiralEyesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
