import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGlassesIconLight as FaceGlassesIconLightClassic, FaceGlassesIconRegular as FaceGlassesIconRegularClassic, FaceGlassesIconSolid as FaceGlassesIconSolidClassic, FaceGlassesIconThin as FaceGlassesIconThinClassic } from "../static/classic/f.js";
import { FaceGlassesIconDefault as FaceGlassesIconDefaultDuotone, FaceGlassesIconLight as FaceGlassesIconLightDuotone, FaceGlassesIconRegular as FaceGlassesIconRegularDuotone, FaceGlassesIconThin as FaceGlassesIconThinDuotone } from "../static/duotone/f.js";
import { FaceGlassesIconLight as FaceGlassesIconLightSharp, FaceGlassesIconRegular as FaceGlassesIconRegularSharp, FaceGlassesIconSolid as FaceGlassesIconSolidSharp, FaceGlassesIconThin as FaceGlassesIconThinSharp } from "../static/sharp/f.js";
import { FaceGlassesIconLight as FaceGlassesIconLightSharpDuotone, FaceGlassesIconRegular as FaceGlassesIconRegularSharpDuotone, FaceGlassesIconSolid as FaceGlassesIconSolidSharpDuotone, FaceGlassesIconThin as FaceGlassesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGlassesIconLightClassic,
    "regular": FaceGlassesIconRegularClassic,
    "solid": FaceGlassesIconSolidClassic,
    "thin": FaceGlassesIconThinClassic,
  },
  "duotone": {
    "default": FaceGlassesIconDefaultDuotone,
    "light": FaceGlassesIconLightDuotone,
    "regular": FaceGlassesIconRegularDuotone,
    "thin": FaceGlassesIconThinDuotone,
  },
  "sharp": {
    "light": FaceGlassesIconLightSharp,
    "regular": FaceGlassesIconRegularSharp,
    "solid": FaceGlassesIconSolidSharp,
    "thin": FaceGlassesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGlassesIconLightSharpDuotone,
    "regular": FaceGlassesIconRegularSharpDuotone,
    "solid": FaceGlassesIconSolidSharpDuotone,
    "thin": FaceGlassesIconThinSharpDuotone,
  },
};

export const FaceGlassesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
