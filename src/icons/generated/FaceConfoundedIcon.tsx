import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceConfoundedIconLight as FaceConfoundedIconLightClassic, FaceConfoundedIconRegular as FaceConfoundedIconRegularClassic, FaceConfoundedIconSolid as FaceConfoundedIconSolidClassic, FaceConfoundedIconThin as FaceConfoundedIconThinClassic } from "../static/classic/f.js";
import { FaceConfoundedIconDefault as FaceConfoundedIconDefaultDuotone, FaceConfoundedIconLight as FaceConfoundedIconLightDuotone, FaceConfoundedIconRegular as FaceConfoundedIconRegularDuotone, FaceConfoundedIconThin as FaceConfoundedIconThinDuotone } from "../static/duotone/f.js";
import { FaceConfoundedIconLight as FaceConfoundedIconLightSharp, FaceConfoundedIconRegular as FaceConfoundedIconRegularSharp, FaceConfoundedIconSolid as FaceConfoundedIconSolidSharp, FaceConfoundedIconThin as FaceConfoundedIconThinSharp } from "../static/sharp/f.js";
import { FaceConfoundedIconLight as FaceConfoundedIconLightSharpDuotone, FaceConfoundedIconRegular as FaceConfoundedIconRegularSharpDuotone, FaceConfoundedIconSolid as FaceConfoundedIconSolidSharpDuotone, FaceConfoundedIconThin as FaceConfoundedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceConfoundedIconLightClassic,
    "regular": FaceConfoundedIconRegularClassic,
    "solid": FaceConfoundedIconSolidClassic,
    "thin": FaceConfoundedIconThinClassic,
  },
  "duotone": {
    "default": FaceConfoundedIconDefaultDuotone,
    "light": FaceConfoundedIconLightDuotone,
    "regular": FaceConfoundedIconRegularDuotone,
    "thin": FaceConfoundedIconThinDuotone,
  },
  "sharp": {
    "light": FaceConfoundedIconLightSharp,
    "regular": FaceConfoundedIconRegularSharp,
    "solid": FaceConfoundedIconSolidSharp,
    "thin": FaceConfoundedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceConfoundedIconLightSharpDuotone,
    "regular": FaceConfoundedIconRegularSharpDuotone,
    "solid": FaceConfoundedIconSolidSharpDuotone,
    "thin": FaceConfoundedIconThinSharpDuotone,
  },
};

export const FaceConfoundedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
