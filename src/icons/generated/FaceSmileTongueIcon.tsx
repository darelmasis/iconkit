import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileTongueIconLight as FaceSmileTongueIconLightClassic, FaceSmileTongueIconRegular as FaceSmileTongueIconRegularClassic, FaceSmileTongueIconSolid as FaceSmileTongueIconSolidClassic, FaceSmileTongueIconThin as FaceSmileTongueIconThinClassic } from "../static/classic/f.js";
import { FaceSmileTongueIconDefault as FaceSmileTongueIconDefaultDuotone, FaceSmileTongueIconLight as FaceSmileTongueIconLightDuotone, FaceSmileTongueIconRegular as FaceSmileTongueIconRegularDuotone, FaceSmileTongueIconThin as FaceSmileTongueIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileTongueIconLight as FaceSmileTongueIconLightSharp, FaceSmileTongueIconRegular as FaceSmileTongueIconRegularSharp, FaceSmileTongueIconSolid as FaceSmileTongueIconSolidSharp, FaceSmileTongueIconThin as FaceSmileTongueIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileTongueIconLight as FaceSmileTongueIconLightSharpDuotone, FaceSmileTongueIconRegular as FaceSmileTongueIconRegularSharpDuotone, FaceSmileTongueIconSolid as FaceSmileTongueIconSolidSharpDuotone, FaceSmileTongueIconThin as FaceSmileTongueIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmileTongueIconLightClassic,
    "regular": FaceSmileTongueIconRegularClassic,
    "solid": FaceSmileTongueIconSolidClassic,
    "thin": FaceSmileTongueIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileTongueIconDefaultDuotone,
    "light": FaceSmileTongueIconLightDuotone,
    "regular": FaceSmileTongueIconRegularDuotone,
    "thin": FaceSmileTongueIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmileTongueIconLightSharp,
    "regular": FaceSmileTongueIconRegularSharp,
    "solid": FaceSmileTongueIconSolidSharp,
    "thin": FaceSmileTongueIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileTongueIconLightSharpDuotone,
    "regular": FaceSmileTongueIconRegularSharpDuotone,
    "solid": FaceSmileTongueIconSolidSharpDuotone,
    "thin": FaceSmileTongueIconThinSharpDuotone,
  },
};

export const FaceSmileTongueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
