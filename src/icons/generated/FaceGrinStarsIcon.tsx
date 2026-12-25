import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinStarsIconLight as FaceGrinStarsIconLightClassic, FaceGrinStarsIconRegular as FaceGrinStarsIconRegularClassic, FaceGrinStarsIconSolid as FaceGrinStarsIconSolidClassic, FaceGrinStarsIconThin as FaceGrinStarsIconThinClassic } from "../static/classic/f.js";
import { FaceGrinStarsIconDefault as FaceGrinStarsIconDefaultDuotone, FaceGrinStarsIconLight as FaceGrinStarsIconLightDuotone, FaceGrinStarsIconRegular as FaceGrinStarsIconRegularDuotone, FaceGrinStarsIconThin as FaceGrinStarsIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinStarsIconLight as FaceGrinStarsIconLightSharp, FaceGrinStarsIconRegular as FaceGrinStarsIconRegularSharp, FaceGrinStarsIconSolid as FaceGrinStarsIconSolidSharp, FaceGrinStarsIconThin as FaceGrinStarsIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinStarsIconLight as FaceGrinStarsIconLightSharpDuotone, FaceGrinStarsIconRegular as FaceGrinStarsIconRegularSharpDuotone, FaceGrinStarsIconSolid as FaceGrinStarsIconSolidSharpDuotone, FaceGrinStarsIconThin as FaceGrinStarsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinStarsIconLightClassic,
    "regular": FaceGrinStarsIconRegularClassic,
    "solid": FaceGrinStarsIconSolidClassic,
    "thin": FaceGrinStarsIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinStarsIconDefaultDuotone,
    "light": FaceGrinStarsIconLightDuotone,
    "regular": FaceGrinStarsIconRegularDuotone,
    "thin": FaceGrinStarsIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinStarsIconLightSharp,
    "regular": FaceGrinStarsIconRegularSharp,
    "solid": FaceGrinStarsIconSolidSharp,
    "thin": FaceGrinStarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinStarsIconLightSharpDuotone,
    "regular": FaceGrinStarsIconRegularSharpDuotone,
    "solid": FaceGrinStarsIconSolidSharpDuotone,
    "thin": FaceGrinStarsIconThinSharpDuotone,
  },
};

export const FaceGrinStarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
