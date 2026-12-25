import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceShakingIconLight as FaceShakingIconLightClassic, FaceShakingIconRegular as FaceShakingIconRegularClassic, FaceShakingIconSolid as FaceShakingIconSolidClassic, FaceShakingIconThin as FaceShakingIconThinClassic } from "../static/classic/f.js";
import { FaceShakingIconDefault as FaceShakingIconDefaultDuotone, FaceShakingIconLight as FaceShakingIconLightDuotone, FaceShakingIconRegular as FaceShakingIconRegularDuotone, FaceShakingIconThin as FaceShakingIconThinDuotone } from "../static/duotone/f.js";
import { FaceShakingIconLight as FaceShakingIconLightSharp, FaceShakingIconRegular as FaceShakingIconRegularSharp, FaceShakingIconSolid as FaceShakingIconSolidSharp, FaceShakingIconThin as FaceShakingIconThinSharp } from "../static/sharp/f.js";
import { FaceShakingIconLight as FaceShakingIconLightSharpDuotone, FaceShakingIconRegular as FaceShakingIconRegularSharpDuotone, FaceShakingIconSolid as FaceShakingIconSolidSharpDuotone, FaceShakingIconThin as FaceShakingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceShakingIconLightClassic,
    "regular": FaceShakingIconRegularClassic,
    "solid": FaceShakingIconSolidClassic,
    "thin": FaceShakingIconThinClassic,
  },
  "duotone": {
    "default": FaceShakingIconDefaultDuotone,
    "light": FaceShakingIconLightDuotone,
    "regular": FaceShakingIconRegularDuotone,
    "thin": FaceShakingIconThinDuotone,
  },
  "sharp": {
    "light": FaceShakingIconLightSharp,
    "regular": FaceShakingIconRegularSharp,
    "solid": FaceShakingIconSolidSharp,
    "thin": FaceShakingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceShakingIconLightSharpDuotone,
    "regular": FaceShakingIconRegularSharpDuotone,
    "solid": FaceShakingIconSolidSharpDuotone,
    "thin": FaceShakingIconThinSharpDuotone,
  },
};

export const FaceShakingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
