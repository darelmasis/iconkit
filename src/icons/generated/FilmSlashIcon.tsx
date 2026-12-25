import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilmSlashIconLight as FilmSlashIconLightClassic, FilmSlashIconRegular as FilmSlashIconRegularClassic, FilmSlashIconSolid as FilmSlashIconSolidClassic, FilmSlashIconThin as FilmSlashIconThinClassic } from "../static/classic/f.js";
import { FilmSlashIconDefault as FilmSlashIconDefaultDuotone, FilmSlashIconLight as FilmSlashIconLightDuotone, FilmSlashIconRegular as FilmSlashIconRegularDuotone, FilmSlashIconThin as FilmSlashIconThinDuotone } from "../static/duotone/f.js";
import { FilmSlashIconLight as FilmSlashIconLightSharp, FilmSlashIconRegular as FilmSlashIconRegularSharp, FilmSlashIconSolid as FilmSlashIconSolidSharp, FilmSlashIconThin as FilmSlashIconThinSharp } from "../static/sharp/f.js";
import { FilmSlashIconLight as FilmSlashIconLightSharpDuotone, FilmSlashIconRegular as FilmSlashIconRegularSharpDuotone, FilmSlashIconSolid as FilmSlashIconSolidSharpDuotone, FilmSlashIconThin as FilmSlashIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilmSlashIconLightClassic,
    "regular": FilmSlashIconRegularClassic,
    "solid": FilmSlashIconSolidClassic,
    "thin": FilmSlashIconThinClassic,
  },
  "duotone": {
    "default": FilmSlashIconDefaultDuotone,
    "light": FilmSlashIconLightDuotone,
    "regular": FilmSlashIconRegularDuotone,
    "thin": FilmSlashIconThinDuotone,
  },
  "sharp": {
    "light": FilmSlashIconLightSharp,
    "regular": FilmSlashIconRegularSharp,
    "solid": FilmSlashIconSolidSharp,
    "thin": FilmSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilmSlashIconLightSharpDuotone,
    "regular": FilmSlashIconRegularSharpDuotone,
    "solid": FilmSlashIconSolidSharpDuotone,
    "thin": FilmSlashIconThinSharpDuotone,
  },
};

export const FilmSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
