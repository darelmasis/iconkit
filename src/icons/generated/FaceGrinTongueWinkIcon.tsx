import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinTongueWinkIconLight as FaceGrinTongueWinkIconLightClassic, FaceGrinTongueWinkIconRegular as FaceGrinTongueWinkIconRegularClassic, FaceGrinTongueWinkIconSolid as FaceGrinTongueWinkIconSolidClassic, FaceGrinTongueWinkIconThin as FaceGrinTongueWinkIconThinClassic } from "../static/classic/f.js";
import { FaceGrinTongueWinkIconDefault as FaceGrinTongueWinkIconDefaultDuotone, FaceGrinTongueWinkIconLight as FaceGrinTongueWinkIconLightDuotone, FaceGrinTongueWinkIconRegular as FaceGrinTongueWinkIconRegularDuotone, FaceGrinTongueWinkIconThin as FaceGrinTongueWinkIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinTongueWinkIconLight as FaceGrinTongueWinkIconLightSharp, FaceGrinTongueWinkIconRegular as FaceGrinTongueWinkIconRegularSharp, FaceGrinTongueWinkIconSolid as FaceGrinTongueWinkIconSolidSharp, FaceGrinTongueWinkIconThin as FaceGrinTongueWinkIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinTongueWinkIconLight as FaceGrinTongueWinkIconLightSharpDuotone, FaceGrinTongueWinkIconRegular as FaceGrinTongueWinkIconRegularSharpDuotone, FaceGrinTongueWinkIconSolid as FaceGrinTongueWinkIconSolidSharpDuotone, FaceGrinTongueWinkIconThin as FaceGrinTongueWinkIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinTongueWinkIconLightClassic,
    "regular": FaceGrinTongueWinkIconRegularClassic,
    "solid": FaceGrinTongueWinkIconSolidClassic,
    "thin": FaceGrinTongueWinkIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinTongueWinkIconDefaultDuotone,
    "light": FaceGrinTongueWinkIconLightDuotone,
    "regular": FaceGrinTongueWinkIconRegularDuotone,
    "thin": FaceGrinTongueWinkIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinTongueWinkIconLightSharp,
    "regular": FaceGrinTongueWinkIconRegularSharp,
    "solid": FaceGrinTongueWinkIconSolidSharp,
    "thin": FaceGrinTongueWinkIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinTongueWinkIconLightSharpDuotone,
    "regular": FaceGrinTongueWinkIconRegularSharpDuotone,
    "solid": FaceGrinTongueWinkIconSolidSharpDuotone,
    "thin": FaceGrinTongueWinkIconThinSharpDuotone,
  },
};

export const FaceGrinTongueWinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
