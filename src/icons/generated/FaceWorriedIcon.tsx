import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceWorriedIconLight as FaceWorriedIconLightClassic, FaceWorriedIconRegular as FaceWorriedIconRegularClassic, FaceWorriedIconSolid as FaceWorriedIconSolidClassic, FaceWorriedIconThin as FaceWorriedIconThinClassic } from "../static/classic/f.js";
import { FaceWorriedIconDefault as FaceWorriedIconDefaultDuotone, FaceWorriedIconLight as FaceWorriedIconLightDuotone, FaceWorriedIconRegular as FaceWorriedIconRegularDuotone, FaceWorriedIconThin as FaceWorriedIconThinDuotone } from "../static/duotone/f.js";
import { FaceWorriedIconLight as FaceWorriedIconLightSharp, FaceWorriedIconRegular as FaceWorriedIconRegularSharp, FaceWorriedIconSolid as FaceWorriedIconSolidSharp, FaceWorriedIconThin as FaceWorriedIconThinSharp } from "../static/sharp/f.js";
import { FaceWorriedIconLight as FaceWorriedIconLightSharpDuotone, FaceWorriedIconRegular as FaceWorriedIconRegularSharpDuotone, FaceWorriedIconSolid as FaceWorriedIconSolidSharpDuotone, FaceWorriedIconThin as FaceWorriedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceWorriedIconLightClassic,
    "regular": FaceWorriedIconRegularClassic,
    "solid": FaceWorriedIconSolidClassic,
    "thin": FaceWorriedIconThinClassic,
  },
  "duotone": {
    "default": FaceWorriedIconDefaultDuotone,
    "light": FaceWorriedIconLightDuotone,
    "regular": FaceWorriedIconRegularDuotone,
    "thin": FaceWorriedIconThinDuotone,
  },
  "sharp": {
    "light": FaceWorriedIconLightSharp,
    "regular": FaceWorriedIconRegularSharp,
    "solid": FaceWorriedIconSolidSharp,
    "thin": FaceWorriedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceWorriedIconLightSharpDuotone,
    "regular": FaceWorriedIconRegularSharpDuotone,
    "solid": FaceWorriedIconSolidSharpDuotone,
    "thin": FaceWorriedIconThinSharpDuotone,
  },
};

export const FaceWorriedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
