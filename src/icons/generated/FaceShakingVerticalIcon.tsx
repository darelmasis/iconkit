import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceShakingVerticalIconLight as FaceShakingVerticalIconLightClassic, FaceShakingVerticalIconRegular as FaceShakingVerticalIconRegularClassic, FaceShakingVerticalIconSolid as FaceShakingVerticalIconSolidClassic, FaceShakingVerticalIconThin as FaceShakingVerticalIconThinClassic } from "../static/classic/f.js";
import { FaceShakingVerticalIconDefault as FaceShakingVerticalIconDefaultDuotone, FaceShakingVerticalIconLight as FaceShakingVerticalIconLightDuotone, FaceShakingVerticalIconRegular as FaceShakingVerticalIconRegularDuotone, FaceShakingVerticalIconThin as FaceShakingVerticalIconThinDuotone } from "../static/duotone/f.js";
import { FaceShakingVerticalIconLight as FaceShakingVerticalIconLightSharp, FaceShakingVerticalIconRegular as FaceShakingVerticalIconRegularSharp, FaceShakingVerticalIconSolid as FaceShakingVerticalIconSolidSharp, FaceShakingVerticalIconThin as FaceShakingVerticalIconThinSharp } from "../static/sharp/f.js";
import { FaceShakingVerticalIconLight as FaceShakingVerticalIconLightSharpDuotone, FaceShakingVerticalIconRegular as FaceShakingVerticalIconRegularSharpDuotone, FaceShakingVerticalIconSolid as FaceShakingVerticalIconSolidSharpDuotone, FaceShakingVerticalIconThin as FaceShakingVerticalIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceShakingVerticalIconLightClassic,
    "regular": FaceShakingVerticalIconRegularClassic,
    "solid": FaceShakingVerticalIconSolidClassic,
    "thin": FaceShakingVerticalIconThinClassic,
  },
  "duotone": {
    "default": FaceShakingVerticalIconDefaultDuotone,
    "light": FaceShakingVerticalIconLightDuotone,
    "regular": FaceShakingVerticalIconRegularDuotone,
    "thin": FaceShakingVerticalIconThinDuotone,
  },
  "sharp": {
    "light": FaceShakingVerticalIconLightSharp,
    "regular": FaceShakingVerticalIconRegularSharp,
    "solid": FaceShakingVerticalIconSolidSharp,
    "thin": FaceShakingVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceShakingVerticalIconLightSharpDuotone,
    "regular": FaceShakingVerticalIconRegularSharpDuotone,
    "solid": FaceShakingVerticalIconSolidSharpDuotone,
    "thin": FaceShakingVerticalIconThinSharpDuotone,
  },
};

export const FaceShakingVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
