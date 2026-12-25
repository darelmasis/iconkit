import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceConfusedIconLight as FaceConfusedIconLightClassic, FaceConfusedIconRegular as FaceConfusedIconRegularClassic, FaceConfusedIconSolid as FaceConfusedIconSolidClassic, FaceConfusedIconThin as FaceConfusedIconThinClassic } from "../static/classic/f.js";
import { FaceConfusedIconDefault as FaceConfusedIconDefaultDuotone, FaceConfusedIconLight as FaceConfusedIconLightDuotone, FaceConfusedIconRegular as FaceConfusedIconRegularDuotone, FaceConfusedIconThin as FaceConfusedIconThinDuotone } from "../static/duotone/f.js";
import { FaceConfusedIconLight as FaceConfusedIconLightSharp, FaceConfusedIconRegular as FaceConfusedIconRegularSharp, FaceConfusedIconSolid as FaceConfusedIconSolidSharp, FaceConfusedIconThin as FaceConfusedIconThinSharp } from "../static/sharp/f.js";
import { FaceConfusedIconLight as FaceConfusedIconLightSharpDuotone, FaceConfusedIconRegular as FaceConfusedIconRegularSharpDuotone, FaceConfusedIconSolid as FaceConfusedIconSolidSharpDuotone, FaceConfusedIconThin as FaceConfusedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceConfusedIconLightClassic,
    "regular": FaceConfusedIconRegularClassic,
    "solid": FaceConfusedIconSolidClassic,
    "thin": FaceConfusedIconThinClassic,
  },
  "duotone": {
    "default": FaceConfusedIconDefaultDuotone,
    "light": FaceConfusedIconLightDuotone,
    "regular": FaceConfusedIconRegularDuotone,
    "thin": FaceConfusedIconThinDuotone,
  },
  "sharp": {
    "light": FaceConfusedIconLightSharp,
    "regular": FaceConfusedIconRegularSharp,
    "solid": FaceConfusedIconSolidSharp,
    "thin": FaceConfusedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceConfusedIconLightSharpDuotone,
    "regular": FaceConfusedIconRegularSharpDuotone,
    "solid": FaceConfusedIconSolidSharpDuotone,
    "thin": FaceConfusedIconThinSharpDuotone,
  },
};

export const FaceConfusedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
