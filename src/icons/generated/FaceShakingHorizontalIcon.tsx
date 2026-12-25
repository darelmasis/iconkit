import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceShakingHorizontalIconLight as FaceShakingHorizontalIconLightClassic, FaceShakingHorizontalIconRegular as FaceShakingHorizontalIconRegularClassic, FaceShakingHorizontalIconSolid as FaceShakingHorizontalIconSolidClassic, FaceShakingHorizontalIconThin as FaceShakingHorizontalIconThinClassic } from "../static/classic/f.js";
import { FaceShakingHorizontalIconDefault as FaceShakingHorizontalIconDefaultDuotone, FaceShakingHorizontalIconLight as FaceShakingHorizontalIconLightDuotone, FaceShakingHorizontalIconRegular as FaceShakingHorizontalIconRegularDuotone, FaceShakingHorizontalIconThin as FaceShakingHorizontalIconThinDuotone } from "../static/duotone/f.js";
import { FaceShakingHorizontalIconLight as FaceShakingHorizontalIconLightSharp, FaceShakingHorizontalIconRegular as FaceShakingHorizontalIconRegularSharp, FaceShakingHorizontalIconSolid as FaceShakingHorizontalIconSolidSharp, FaceShakingHorizontalIconThin as FaceShakingHorizontalIconThinSharp } from "../static/sharp/f.js";
import { FaceShakingHorizontalIconLight as FaceShakingHorizontalIconLightSharpDuotone, FaceShakingHorizontalIconRegular as FaceShakingHorizontalIconRegularSharpDuotone, FaceShakingHorizontalIconSolid as FaceShakingHorizontalIconSolidSharpDuotone, FaceShakingHorizontalIconThin as FaceShakingHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceShakingHorizontalIconLightClassic,
    "regular": FaceShakingHorizontalIconRegularClassic,
    "solid": FaceShakingHorizontalIconSolidClassic,
    "thin": FaceShakingHorizontalIconThinClassic,
  },
  "duotone": {
    "default": FaceShakingHorizontalIconDefaultDuotone,
    "light": FaceShakingHorizontalIconLightDuotone,
    "regular": FaceShakingHorizontalIconRegularDuotone,
    "thin": FaceShakingHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": FaceShakingHorizontalIconLightSharp,
    "regular": FaceShakingHorizontalIconRegularSharp,
    "solid": FaceShakingHorizontalIconSolidSharp,
    "thin": FaceShakingHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceShakingHorizontalIconLightSharpDuotone,
    "regular": FaceShakingHorizontalIconRegularSharpDuotone,
    "solid": FaceShakingHorizontalIconSolidSharpDuotone,
    "thin": FaceShakingHorizontalIconThinSharpDuotone,
  },
};

export const FaceShakingHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
