import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilmMusicIconLight as FilmMusicIconLightClassic, FilmMusicIconRegular as FilmMusicIconRegularClassic, FilmMusicIconSolid as FilmMusicIconSolidClassic, FilmMusicIconThin as FilmMusicIconThinClassic } from "../static/classic/f.js";
import { FilmMusicIconDefault as FilmMusicIconDefaultDuotone, FilmMusicIconLight as FilmMusicIconLightDuotone, FilmMusicIconRegular as FilmMusicIconRegularDuotone, FilmMusicIconThin as FilmMusicIconThinDuotone } from "../static/duotone/f.js";
import { FilmMusicIconLight as FilmMusicIconLightSharp, FilmMusicIconRegular as FilmMusicIconRegularSharp, FilmMusicIconSolid as FilmMusicIconSolidSharp, FilmMusicIconThin as FilmMusicIconThinSharp } from "../static/sharp/f.js";
import { FilmMusicIconLight as FilmMusicIconLightSharpDuotone, FilmMusicIconRegular as FilmMusicIconRegularSharpDuotone, FilmMusicIconSolid as FilmMusicIconSolidSharpDuotone, FilmMusicIconThin as FilmMusicIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilmMusicIconLightClassic,
    "regular": FilmMusicIconRegularClassic,
    "solid": FilmMusicIconSolidClassic,
    "thin": FilmMusicIconThinClassic,
  },
  "duotone": {
    "default": FilmMusicIconDefaultDuotone,
    "light": FilmMusicIconLightDuotone,
    "regular": FilmMusicIconRegularDuotone,
    "thin": FilmMusicIconThinDuotone,
  },
  "sharp": {
    "light": FilmMusicIconLightSharp,
    "regular": FilmMusicIconRegularSharp,
    "solid": FilmMusicIconSolidSharp,
    "thin": FilmMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilmMusicIconLightSharpDuotone,
    "regular": FilmMusicIconRegularSharpDuotone,
    "solid": FilmMusicIconSolidSharpDuotone,
    "thin": FilmMusicIconThinSharpDuotone,
  },
};

export const FilmMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
