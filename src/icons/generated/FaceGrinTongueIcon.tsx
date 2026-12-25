import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinTongueIconLight as FaceGrinTongueIconLightClassic, FaceGrinTongueIconRegular as FaceGrinTongueIconRegularClassic, FaceGrinTongueIconSolid as FaceGrinTongueIconSolidClassic, FaceGrinTongueIconThin as FaceGrinTongueIconThinClassic } from "../static/classic/f.js";
import { FaceGrinTongueIconDefault as FaceGrinTongueIconDefaultDuotone, FaceGrinTongueIconLight as FaceGrinTongueIconLightDuotone, FaceGrinTongueIconRegular as FaceGrinTongueIconRegularDuotone, FaceGrinTongueIconThin as FaceGrinTongueIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinTongueIconLight as FaceGrinTongueIconLightSharp, FaceGrinTongueIconRegular as FaceGrinTongueIconRegularSharp, FaceGrinTongueIconSolid as FaceGrinTongueIconSolidSharp, FaceGrinTongueIconThin as FaceGrinTongueIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinTongueIconLight as FaceGrinTongueIconLightSharpDuotone, FaceGrinTongueIconRegular as FaceGrinTongueIconRegularSharpDuotone, FaceGrinTongueIconSolid as FaceGrinTongueIconSolidSharpDuotone, FaceGrinTongueIconThin as FaceGrinTongueIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinTongueIconLightClassic,
    "regular": FaceGrinTongueIconRegularClassic,
    "solid": FaceGrinTongueIconSolidClassic,
    "thin": FaceGrinTongueIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinTongueIconDefaultDuotone,
    "light": FaceGrinTongueIconLightDuotone,
    "regular": FaceGrinTongueIconRegularDuotone,
    "thin": FaceGrinTongueIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinTongueIconLightSharp,
    "regular": FaceGrinTongueIconRegularSharp,
    "solid": FaceGrinTongueIconSolidSharp,
    "thin": FaceGrinTongueIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinTongueIconLightSharpDuotone,
    "regular": FaceGrinTongueIconRegularSharpDuotone,
    "solid": FaceGrinTongueIconSolidSharpDuotone,
    "thin": FaceGrinTongueIconThinSharpDuotone,
  },
};

export const FaceGrinTongueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
