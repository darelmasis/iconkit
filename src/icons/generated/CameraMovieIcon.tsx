import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraMovieIconLight as CameraMovieIconLightClassic, CameraMovieIconRegular as CameraMovieIconRegularClassic, CameraMovieIconSolid as CameraMovieIconSolidClassic, CameraMovieIconThin as CameraMovieIconThinClassic } from "../static/classic/c.js";
import { CameraMovieIconDefault as CameraMovieIconDefaultDuotone, CameraMovieIconLight as CameraMovieIconLightDuotone, CameraMovieIconRegular as CameraMovieIconRegularDuotone, CameraMovieIconThin as CameraMovieIconThinDuotone } from "../static/duotone/c.js";
import { CameraMovieIconLight as CameraMovieIconLightSharp, CameraMovieIconRegular as CameraMovieIconRegularSharp, CameraMovieIconSolid as CameraMovieIconSolidSharp, CameraMovieIconThin as CameraMovieIconThinSharp } from "../static/sharp/c.js";
import { CameraMovieIconLight as CameraMovieIconLightSharpDuotone, CameraMovieIconRegular as CameraMovieIconRegularSharpDuotone, CameraMovieIconSolid as CameraMovieIconSolidSharpDuotone, CameraMovieIconThin as CameraMovieIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraMovieIconLightClassic,
    "regular": CameraMovieIconRegularClassic,
    "solid": CameraMovieIconSolidClassic,
    "thin": CameraMovieIconThinClassic,
  },
  "duotone": {
    "default": CameraMovieIconDefaultDuotone,
    "light": CameraMovieIconLightDuotone,
    "regular": CameraMovieIconRegularDuotone,
    "thin": CameraMovieIconThinDuotone,
  },
  "sharp": {
    "light": CameraMovieIconLightSharp,
    "regular": CameraMovieIconRegularSharp,
    "solid": CameraMovieIconSolidSharp,
    "thin": CameraMovieIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraMovieIconLightSharpDuotone,
    "regular": CameraMovieIconRegularSharpDuotone,
    "solid": CameraMovieIconSolidSharpDuotone,
    "thin": CameraMovieIconThinSharpDuotone,
  },
};

export const CameraMovieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
