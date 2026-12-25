import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceKissClosedEyesIconLight as FaceKissClosedEyesIconLightClassic, FaceKissClosedEyesIconRegular as FaceKissClosedEyesIconRegularClassic, FaceKissClosedEyesIconSolid as FaceKissClosedEyesIconSolidClassic, FaceKissClosedEyesIconThin as FaceKissClosedEyesIconThinClassic } from "../static/classic/f.js";
import { FaceKissClosedEyesIconDefault as FaceKissClosedEyesIconDefaultDuotone, FaceKissClosedEyesIconLight as FaceKissClosedEyesIconLightDuotone, FaceKissClosedEyesIconRegular as FaceKissClosedEyesIconRegularDuotone, FaceKissClosedEyesIconThin as FaceKissClosedEyesIconThinDuotone } from "../static/duotone/f.js";
import { FaceKissClosedEyesIconLight as FaceKissClosedEyesIconLightSharp, FaceKissClosedEyesIconRegular as FaceKissClosedEyesIconRegularSharp, FaceKissClosedEyesIconSolid as FaceKissClosedEyesIconSolidSharp, FaceKissClosedEyesIconThin as FaceKissClosedEyesIconThinSharp } from "../static/sharp/f.js";
import { FaceKissClosedEyesIconLight as FaceKissClosedEyesIconLightSharpDuotone, FaceKissClosedEyesIconRegular as FaceKissClosedEyesIconRegularSharpDuotone, FaceKissClosedEyesIconSolid as FaceKissClosedEyesIconSolidSharpDuotone, FaceKissClosedEyesIconThin as FaceKissClosedEyesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceKissClosedEyesIconLightClassic,
    "regular": FaceKissClosedEyesIconRegularClassic,
    "solid": FaceKissClosedEyesIconSolidClassic,
    "thin": FaceKissClosedEyesIconThinClassic,
  },
  "duotone": {
    "default": FaceKissClosedEyesIconDefaultDuotone,
    "light": FaceKissClosedEyesIconLightDuotone,
    "regular": FaceKissClosedEyesIconRegularDuotone,
    "thin": FaceKissClosedEyesIconThinDuotone,
  },
  "sharp": {
    "light": FaceKissClosedEyesIconLightSharp,
    "regular": FaceKissClosedEyesIconRegularSharp,
    "solid": FaceKissClosedEyesIconSolidSharp,
    "thin": FaceKissClosedEyesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceKissClosedEyesIconLightSharpDuotone,
    "regular": FaceKissClosedEyesIconRegularSharpDuotone,
    "solid": FaceKissClosedEyesIconSolidSharpDuotone,
    "thin": FaceKissClosedEyesIconThinSharpDuotone,
  },
};

export const FaceKissClosedEyesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
