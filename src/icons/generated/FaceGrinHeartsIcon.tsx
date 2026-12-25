import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinHeartsIconLight as FaceGrinHeartsIconLightClassic, FaceGrinHeartsIconRegular as FaceGrinHeartsIconRegularClassic, FaceGrinHeartsIconSolid as FaceGrinHeartsIconSolidClassic, FaceGrinHeartsIconThin as FaceGrinHeartsIconThinClassic } from "../static/classic/f.js";
import { FaceGrinHeartsIconDefault as FaceGrinHeartsIconDefaultDuotone, FaceGrinHeartsIconLight as FaceGrinHeartsIconLightDuotone, FaceGrinHeartsIconRegular as FaceGrinHeartsIconRegularDuotone, FaceGrinHeartsIconThin as FaceGrinHeartsIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinHeartsIconLight as FaceGrinHeartsIconLightSharp, FaceGrinHeartsIconRegular as FaceGrinHeartsIconRegularSharp, FaceGrinHeartsIconSolid as FaceGrinHeartsIconSolidSharp, FaceGrinHeartsIconThin as FaceGrinHeartsIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinHeartsIconLight as FaceGrinHeartsIconLightSharpDuotone, FaceGrinHeartsIconRegular as FaceGrinHeartsIconRegularSharpDuotone, FaceGrinHeartsIconSolid as FaceGrinHeartsIconSolidSharpDuotone, FaceGrinHeartsIconThin as FaceGrinHeartsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinHeartsIconLightClassic,
    "regular": FaceGrinHeartsIconRegularClassic,
    "solid": FaceGrinHeartsIconSolidClassic,
    "thin": FaceGrinHeartsIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinHeartsIconDefaultDuotone,
    "light": FaceGrinHeartsIconLightDuotone,
    "regular": FaceGrinHeartsIconRegularDuotone,
    "thin": FaceGrinHeartsIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinHeartsIconLightSharp,
    "regular": FaceGrinHeartsIconRegularSharp,
    "solid": FaceGrinHeartsIconSolidSharp,
    "thin": FaceGrinHeartsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinHeartsIconLightSharpDuotone,
    "regular": FaceGrinHeartsIconRegularSharpDuotone,
    "solid": FaceGrinHeartsIconSolidSharpDuotone,
    "thin": FaceGrinHeartsIconThinSharpDuotone,
  },
};

export const FaceGrinHeartsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
