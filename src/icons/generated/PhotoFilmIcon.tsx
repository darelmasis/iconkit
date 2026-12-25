import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhotoFilmIconLight as PhotoFilmIconLightClassic, PhotoFilmIconRegular as PhotoFilmIconRegularClassic, PhotoFilmIconSolid as PhotoFilmIconSolidClassic, PhotoFilmIconThin as PhotoFilmIconThinClassic } from "../static/classic/p.js";
import { PhotoFilmIconDefault as PhotoFilmIconDefaultDuotone, PhotoFilmIconLight as PhotoFilmIconLightDuotone, PhotoFilmIconRegular as PhotoFilmIconRegularDuotone, PhotoFilmIconThin as PhotoFilmIconThinDuotone } from "../static/duotone/p.js";
import { PhotoFilmIconLight as PhotoFilmIconLightSharp, PhotoFilmIconRegular as PhotoFilmIconRegularSharp, PhotoFilmIconSolid as PhotoFilmIconSolidSharp, PhotoFilmIconThin as PhotoFilmIconThinSharp } from "../static/sharp/p.js";
import { PhotoFilmIconLight as PhotoFilmIconLightSharpDuotone, PhotoFilmIconRegular as PhotoFilmIconRegularSharpDuotone, PhotoFilmIconSolid as PhotoFilmIconSolidSharpDuotone, PhotoFilmIconThin as PhotoFilmIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhotoFilmIconLightClassic,
    "regular": PhotoFilmIconRegularClassic,
    "solid": PhotoFilmIconSolidClassic,
    "thin": PhotoFilmIconThinClassic,
  },
  "duotone": {
    "default": PhotoFilmIconDefaultDuotone,
    "light": PhotoFilmIconLightDuotone,
    "regular": PhotoFilmIconRegularDuotone,
    "thin": PhotoFilmIconThinDuotone,
  },
  "sharp": {
    "light": PhotoFilmIconLightSharp,
    "regular": PhotoFilmIconRegularSharp,
    "solid": PhotoFilmIconSolidSharp,
    "thin": PhotoFilmIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhotoFilmIconLightSharpDuotone,
    "regular": PhotoFilmIconRegularSharpDuotone,
    "solid": PhotoFilmIconSolidSharpDuotone,
    "thin": PhotoFilmIconThinSharpDuotone,
  },
};

export const PhotoFilmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
