import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceMonocleIconLight as FaceMonocleIconLightClassic, FaceMonocleIconRegular as FaceMonocleIconRegularClassic, FaceMonocleIconSolid as FaceMonocleIconSolidClassic, FaceMonocleIconThin as FaceMonocleIconThinClassic } from "../static/classic/f.js";
import { FaceMonocleIconDefault as FaceMonocleIconDefaultDuotone, FaceMonocleIconLight as FaceMonocleIconLightDuotone, FaceMonocleIconRegular as FaceMonocleIconRegularDuotone, FaceMonocleIconThin as FaceMonocleIconThinDuotone } from "../static/duotone/f.js";
import { FaceMonocleIconLight as FaceMonocleIconLightSharp, FaceMonocleIconRegular as FaceMonocleIconRegularSharp, FaceMonocleIconSolid as FaceMonocleIconSolidSharp, FaceMonocleIconThin as FaceMonocleIconThinSharp } from "../static/sharp/f.js";
import { FaceMonocleIconLight as FaceMonocleIconLightSharpDuotone, FaceMonocleIconRegular as FaceMonocleIconRegularSharpDuotone, FaceMonocleIconSolid as FaceMonocleIconSolidSharpDuotone, FaceMonocleIconThin as FaceMonocleIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceMonocleIconLightClassic,
    "regular": FaceMonocleIconRegularClassic,
    "solid": FaceMonocleIconSolidClassic,
    "thin": FaceMonocleIconThinClassic,
  },
  "duotone": {
    "default": FaceMonocleIconDefaultDuotone,
    "light": FaceMonocleIconLightDuotone,
    "regular": FaceMonocleIconRegularDuotone,
    "thin": FaceMonocleIconThinDuotone,
  },
  "sharp": {
    "light": FaceMonocleIconLightSharp,
    "regular": FaceMonocleIconRegularSharp,
    "solid": FaceMonocleIconSolidSharp,
    "thin": FaceMonocleIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceMonocleIconLightSharpDuotone,
    "regular": FaceMonocleIconRegularSharpDuotone,
    "solid": FaceMonocleIconSolidSharpDuotone,
    "thin": FaceMonocleIconThinSharpDuotone,
  },
};

export const FaceMonocleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
