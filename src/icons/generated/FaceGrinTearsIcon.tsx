import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinTearsIconLight as FaceGrinTearsIconLightClassic, FaceGrinTearsIconRegular as FaceGrinTearsIconRegularClassic, FaceGrinTearsIconSolid as FaceGrinTearsIconSolidClassic, FaceGrinTearsIconThin as FaceGrinTearsIconThinClassic } from "../static/classic/f.js";
import { FaceGrinTearsIconDefault as FaceGrinTearsIconDefaultDuotone, FaceGrinTearsIconLight as FaceGrinTearsIconLightDuotone, FaceGrinTearsIconRegular as FaceGrinTearsIconRegularDuotone, FaceGrinTearsIconThin as FaceGrinTearsIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinTearsIconLight as FaceGrinTearsIconLightSharp, FaceGrinTearsIconRegular as FaceGrinTearsIconRegularSharp, FaceGrinTearsIconSolid as FaceGrinTearsIconSolidSharp, FaceGrinTearsIconThin as FaceGrinTearsIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinTearsIconLight as FaceGrinTearsIconLightSharpDuotone, FaceGrinTearsIconRegular as FaceGrinTearsIconRegularSharpDuotone, FaceGrinTearsIconSolid as FaceGrinTearsIconSolidSharpDuotone, FaceGrinTearsIconThin as FaceGrinTearsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinTearsIconLightClassic,
    "regular": FaceGrinTearsIconRegularClassic,
    "solid": FaceGrinTearsIconSolidClassic,
    "thin": FaceGrinTearsIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinTearsIconDefaultDuotone,
    "light": FaceGrinTearsIconLightDuotone,
    "regular": FaceGrinTearsIconRegularDuotone,
    "thin": FaceGrinTearsIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinTearsIconLightSharp,
    "regular": FaceGrinTearsIconRegularSharp,
    "solid": FaceGrinTearsIconSolidSharp,
    "thin": FaceGrinTearsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinTearsIconLightSharpDuotone,
    "regular": FaceGrinTearsIconRegularSharpDuotone,
    "solid": FaceGrinTearsIconSolidSharpDuotone,
    "thin": FaceGrinTearsIconThinSharpDuotone,
  },
};

export const FaceGrinTearsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
