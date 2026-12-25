import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmilePlusIconLight as FaceSmilePlusIconLightClassic, FaceSmilePlusIconRegular as FaceSmilePlusIconRegularClassic, FaceSmilePlusIconSolid as FaceSmilePlusIconSolidClassic, FaceSmilePlusIconThin as FaceSmilePlusIconThinClassic } from "../static/classic/f.js";
import { FaceSmilePlusIconDefault as FaceSmilePlusIconDefaultDuotone, FaceSmilePlusIconLight as FaceSmilePlusIconLightDuotone, FaceSmilePlusIconRegular as FaceSmilePlusIconRegularDuotone, FaceSmilePlusIconThin as FaceSmilePlusIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmilePlusIconLight as FaceSmilePlusIconLightSharp, FaceSmilePlusIconRegular as FaceSmilePlusIconRegularSharp, FaceSmilePlusIconSolid as FaceSmilePlusIconSolidSharp, FaceSmilePlusIconThin as FaceSmilePlusIconThinSharp } from "../static/sharp/f.js";
import { FaceSmilePlusIconLight as FaceSmilePlusIconLightSharpDuotone, FaceSmilePlusIconRegular as FaceSmilePlusIconRegularSharpDuotone, FaceSmilePlusIconSolid as FaceSmilePlusIconSolidSharpDuotone, FaceSmilePlusIconThin as FaceSmilePlusIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmilePlusIconLightClassic,
    "regular": FaceSmilePlusIconRegularClassic,
    "solid": FaceSmilePlusIconSolidClassic,
    "thin": FaceSmilePlusIconThinClassic,
  },
  "duotone": {
    "default": FaceSmilePlusIconDefaultDuotone,
    "light": FaceSmilePlusIconLightDuotone,
    "regular": FaceSmilePlusIconRegularDuotone,
    "thin": FaceSmilePlusIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmilePlusIconLightSharp,
    "regular": FaceSmilePlusIconRegularSharp,
    "solid": FaceSmilePlusIconSolidSharp,
    "thin": FaceSmilePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmilePlusIconLightSharpDuotone,
    "regular": FaceSmilePlusIconRegularSharpDuotone,
    "solid": FaceSmilePlusIconSolidSharpDuotone,
    "thin": FaceSmilePlusIconThinSharpDuotone,
  },
};

export const FaceSmilePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
