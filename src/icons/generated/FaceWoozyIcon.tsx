import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceWoozyIconLight as FaceWoozyIconLightClassic, FaceWoozyIconRegular as FaceWoozyIconRegularClassic, FaceWoozyIconSolid as FaceWoozyIconSolidClassic, FaceWoozyIconThin as FaceWoozyIconThinClassic } from "../static/classic/f.js";
import { FaceWoozyIconDefault as FaceWoozyIconDefaultDuotone, FaceWoozyIconLight as FaceWoozyIconLightDuotone, FaceWoozyIconRegular as FaceWoozyIconRegularDuotone, FaceWoozyIconThin as FaceWoozyIconThinDuotone } from "../static/duotone/f.js";
import { FaceWoozyIconLight as FaceWoozyIconLightSharp, FaceWoozyIconRegular as FaceWoozyIconRegularSharp, FaceWoozyIconSolid as FaceWoozyIconSolidSharp, FaceWoozyIconThin as FaceWoozyIconThinSharp } from "../static/sharp/f.js";
import { FaceWoozyIconLight as FaceWoozyIconLightSharpDuotone, FaceWoozyIconRegular as FaceWoozyIconRegularSharpDuotone, FaceWoozyIconSolid as FaceWoozyIconSolidSharpDuotone, FaceWoozyIconThin as FaceWoozyIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceWoozyIconLightClassic,
    "regular": FaceWoozyIconRegularClassic,
    "solid": FaceWoozyIconSolidClassic,
    "thin": FaceWoozyIconThinClassic,
  },
  "duotone": {
    "default": FaceWoozyIconDefaultDuotone,
    "light": FaceWoozyIconLightDuotone,
    "regular": FaceWoozyIconRegularDuotone,
    "thin": FaceWoozyIconThinDuotone,
  },
  "sharp": {
    "light": FaceWoozyIconLightSharp,
    "regular": FaceWoozyIconRegularSharp,
    "solid": FaceWoozyIconSolidSharp,
    "thin": FaceWoozyIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceWoozyIconLightSharpDuotone,
    "regular": FaceWoozyIconRegularSharpDuotone,
    "solid": FaceWoozyIconSolidSharpDuotone,
    "thin": FaceWoozyIconThinSharpDuotone,
  },
};

export const FaceWoozyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
