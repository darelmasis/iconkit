import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinTongueSquintIconLight as FaceGrinTongueSquintIconLightClassic, FaceGrinTongueSquintIconRegular as FaceGrinTongueSquintIconRegularClassic, FaceGrinTongueSquintIconSolid as FaceGrinTongueSquintIconSolidClassic, FaceGrinTongueSquintIconThin as FaceGrinTongueSquintIconThinClassic } from "../static/classic/f.js";
import { FaceGrinTongueSquintIconDefault as FaceGrinTongueSquintIconDefaultDuotone, FaceGrinTongueSquintIconLight as FaceGrinTongueSquintIconLightDuotone, FaceGrinTongueSquintIconRegular as FaceGrinTongueSquintIconRegularDuotone, FaceGrinTongueSquintIconThin as FaceGrinTongueSquintIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinTongueSquintIconLight as FaceGrinTongueSquintIconLightSharp, FaceGrinTongueSquintIconRegular as FaceGrinTongueSquintIconRegularSharp, FaceGrinTongueSquintIconSolid as FaceGrinTongueSquintIconSolidSharp, FaceGrinTongueSquintIconThin as FaceGrinTongueSquintIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinTongueSquintIconLight as FaceGrinTongueSquintIconLightSharpDuotone, FaceGrinTongueSquintIconRegular as FaceGrinTongueSquintIconRegularSharpDuotone, FaceGrinTongueSquintIconSolid as FaceGrinTongueSquintIconSolidSharpDuotone, FaceGrinTongueSquintIconThin as FaceGrinTongueSquintIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinTongueSquintIconLightClassic,
    "regular": FaceGrinTongueSquintIconRegularClassic,
    "solid": FaceGrinTongueSquintIconSolidClassic,
    "thin": FaceGrinTongueSquintIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinTongueSquintIconDefaultDuotone,
    "light": FaceGrinTongueSquintIconLightDuotone,
    "regular": FaceGrinTongueSquintIconRegularDuotone,
    "thin": FaceGrinTongueSquintIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinTongueSquintIconLightSharp,
    "regular": FaceGrinTongueSquintIconRegularSharp,
    "solid": FaceGrinTongueSquintIconSolidSharp,
    "thin": FaceGrinTongueSquintIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinTongueSquintIconLightSharpDuotone,
    "regular": FaceGrinTongueSquintIconRegularSharpDuotone,
    "solid": FaceGrinTongueSquintIconSolidSharpDuotone,
    "thin": FaceGrinTongueSquintIconThinSharpDuotone,
  },
};

export const FaceGrinTongueSquintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
