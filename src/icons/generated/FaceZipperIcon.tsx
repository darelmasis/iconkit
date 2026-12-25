import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceZipperIconLight as FaceZipperIconLightClassic, FaceZipperIconRegular as FaceZipperIconRegularClassic, FaceZipperIconSolid as FaceZipperIconSolidClassic, FaceZipperIconThin as FaceZipperIconThinClassic } from "../static/classic/f.js";
import { FaceZipperIconDefault as FaceZipperIconDefaultDuotone, FaceZipperIconLight as FaceZipperIconLightDuotone, FaceZipperIconRegular as FaceZipperIconRegularDuotone, FaceZipperIconThin as FaceZipperIconThinDuotone } from "../static/duotone/f.js";
import { FaceZipperIconLight as FaceZipperIconLightSharp, FaceZipperIconRegular as FaceZipperIconRegularSharp, FaceZipperIconSolid as FaceZipperIconSolidSharp, FaceZipperIconThin as FaceZipperIconThinSharp } from "../static/sharp/f.js";
import { FaceZipperIconLight as FaceZipperIconLightSharpDuotone, FaceZipperIconRegular as FaceZipperIconRegularSharpDuotone, FaceZipperIconSolid as FaceZipperIconSolidSharpDuotone, FaceZipperIconThin as FaceZipperIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceZipperIconLightClassic,
    "regular": FaceZipperIconRegularClassic,
    "solid": FaceZipperIconSolidClassic,
    "thin": FaceZipperIconThinClassic,
  },
  "duotone": {
    "default": FaceZipperIconDefaultDuotone,
    "light": FaceZipperIconLightDuotone,
    "regular": FaceZipperIconRegularDuotone,
    "thin": FaceZipperIconThinDuotone,
  },
  "sharp": {
    "light": FaceZipperIconLightSharp,
    "regular": FaceZipperIconRegularSharp,
    "solid": FaceZipperIconSolidSharp,
    "thin": FaceZipperIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceZipperIconLightSharpDuotone,
    "regular": FaceZipperIconRegularSharpDuotone,
    "solid": FaceZipperIconSolidSharpDuotone,
    "thin": FaceZipperIconThinSharpDuotone,
  },
};

export const FaceZipperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
