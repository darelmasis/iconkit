import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhotoFilmMusicIconLight as PhotoFilmMusicIconLightClassic, PhotoFilmMusicIconRegular as PhotoFilmMusicIconRegularClassic, PhotoFilmMusicIconSolid as PhotoFilmMusicIconSolidClassic, PhotoFilmMusicIconThin as PhotoFilmMusicIconThinClassic } from "../static/classic/p.js";
import { PhotoFilmMusicIconDefault as PhotoFilmMusicIconDefaultDuotone, PhotoFilmMusicIconLight as PhotoFilmMusicIconLightDuotone, PhotoFilmMusicIconRegular as PhotoFilmMusicIconRegularDuotone, PhotoFilmMusicIconThin as PhotoFilmMusicIconThinDuotone } from "../static/duotone/p.js";
import { PhotoFilmMusicIconLight as PhotoFilmMusicIconLightSharp, PhotoFilmMusicIconRegular as PhotoFilmMusicIconRegularSharp, PhotoFilmMusicIconSolid as PhotoFilmMusicIconSolidSharp, PhotoFilmMusicIconThin as PhotoFilmMusicIconThinSharp } from "../static/sharp/p.js";
import { PhotoFilmMusicIconLight as PhotoFilmMusicIconLightSharpDuotone, PhotoFilmMusicIconRegular as PhotoFilmMusicIconRegularSharpDuotone, PhotoFilmMusicIconSolid as PhotoFilmMusicIconSolidSharpDuotone, PhotoFilmMusicIconThin as PhotoFilmMusicIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhotoFilmMusicIconLightClassic,
    "regular": PhotoFilmMusicIconRegularClassic,
    "solid": PhotoFilmMusicIconSolidClassic,
    "thin": PhotoFilmMusicIconThinClassic,
  },
  "duotone": {
    "default": PhotoFilmMusicIconDefaultDuotone,
    "light": PhotoFilmMusicIconLightDuotone,
    "regular": PhotoFilmMusicIconRegularDuotone,
    "thin": PhotoFilmMusicIconThinDuotone,
  },
  "sharp": {
    "light": PhotoFilmMusicIconLightSharp,
    "regular": PhotoFilmMusicIconRegularSharp,
    "solid": PhotoFilmMusicIconSolidSharp,
    "thin": PhotoFilmMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhotoFilmMusicIconLightSharpDuotone,
    "regular": PhotoFilmMusicIconRegularSharpDuotone,
    "solid": PhotoFilmMusicIconSolidSharpDuotone,
    "thin": PhotoFilmMusicIconThinSharpDuotone,
  },
};

export const PhotoFilmMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
