import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileHeartsIconLight as FaceSmileHeartsIconLightClassic, FaceSmileHeartsIconRegular as FaceSmileHeartsIconRegularClassic, FaceSmileHeartsIconSolid as FaceSmileHeartsIconSolidClassic, FaceSmileHeartsIconThin as FaceSmileHeartsIconThinClassic } from "../static/classic/f.js";
import { FaceSmileHeartsIconDefault as FaceSmileHeartsIconDefaultDuotone, FaceSmileHeartsIconLight as FaceSmileHeartsIconLightDuotone, FaceSmileHeartsIconRegular as FaceSmileHeartsIconRegularDuotone, FaceSmileHeartsIconThin as FaceSmileHeartsIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileHeartsIconLight as FaceSmileHeartsIconLightSharp, FaceSmileHeartsIconRegular as FaceSmileHeartsIconRegularSharp, FaceSmileHeartsIconSolid as FaceSmileHeartsIconSolidSharp, FaceSmileHeartsIconThin as FaceSmileHeartsIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileHeartsIconLight as FaceSmileHeartsIconLightSharpDuotone, FaceSmileHeartsIconRegular as FaceSmileHeartsIconRegularSharpDuotone, FaceSmileHeartsIconSolid as FaceSmileHeartsIconSolidSharpDuotone, FaceSmileHeartsIconThin as FaceSmileHeartsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmileHeartsIconLightClassic,
    "regular": FaceSmileHeartsIconRegularClassic,
    "solid": FaceSmileHeartsIconSolidClassic,
    "thin": FaceSmileHeartsIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileHeartsIconDefaultDuotone,
    "light": FaceSmileHeartsIconLightDuotone,
    "regular": FaceSmileHeartsIconRegularDuotone,
    "thin": FaceSmileHeartsIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmileHeartsIconLightSharp,
    "regular": FaceSmileHeartsIconRegularSharp,
    "solid": FaceSmileHeartsIconSolidSharp,
    "thin": FaceSmileHeartsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileHeartsIconLightSharpDuotone,
    "regular": FaceSmileHeartsIconRegularSharpDuotone,
    "solid": FaceSmileHeartsIconSolidSharpDuotone,
    "thin": FaceSmileHeartsIconThinSharpDuotone,
  },
};

export const FaceSmileHeartsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
