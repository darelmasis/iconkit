import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileHaloIconLight as FaceSmileHaloIconLightClassic, FaceSmileHaloIconRegular as FaceSmileHaloIconRegularClassic, FaceSmileHaloIconSolid as FaceSmileHaloIconSolidClassic, FaceSmileHaloIconThin as FaceSmileHaloIconThinClassic } from "../static/classic/f.js";
import { FaceSmileHaloIconDefault as FaceSmileHaloIconDefaultDuotone, FaceSmileHaloIconLight as FaceSmileHaloIconLightDuotone, FaceSmileHaloIconRegular as FaceSmileHaloIconRegularDuotone, FaceSmileHaloIconThin as FaceSmileHaloIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileHaloIconLight as FaceSmileHaloIconLightSharp, FaceSmileHaloIconRegular as FaceSmileHaloIconRegularSharp, FaceSmileHaloIconSolid as FaceSmileHaloIconSolidSharp, FaceSmileHaloIconThin as FaceSmileHaloIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileHaloIconLight as FaceSmileHaloIconLightSharpDuotone, FaceSmileHaloIconRegular as FaceSmileHaloIconRegularSharpDuotone, FaceSmileHaloIconSolid as FaceSmileHaloIconSolidSharpDuotone, FaceSmileHaloIconThin as FaceSmileHaloIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmileHaloIconLightClassic,
    "regular": FaceSmileHaloIconRegularClassic,
    "solid": FaceSmileHaloIconSolidClassic,
    "thin": FaceSmileHaloIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileHaloIconDefaultDuotone,
    "light": FaceSmileHaloIconLightDuotone,
    "regular": FaceSmileHaloIconRegularDuotone,
    "thin": FaceSmileHaloIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmileHaloIconLightSharp,
    "regular": FaceSmileHaloIconRegularSharp,
    "solid": FaceSmileHaloIconSolidSharp,
    "thin": FaceSmileHaloIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileHaloIconLightSharpDuotone,
    "regular": FaceSmileHaloIconRegularSharpDuotone,
    "solid": FaceSmileHaloIconSolidSharpDuotone,
    "thin": FaceSmileHaloIconThinSharpDuotone,
  },
};

export const FaceSmileHaloIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
