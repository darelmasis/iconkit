import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilmCanisterIconLight as FilmCanisterIconLightClassic, FilmCanisterIconRegular as FilmCanisterIconRegularClassic, FilmCanisterIconSolid as FilmCanisterIconSolidClassic, FilmCanisterIconThin as FilmCanisterIconThinClassic } from "../static/classic/f.js";
import { FilmCanisterIconDefault as FilmCanisterIconDefaultDuotone, FilmCanisterIconLight as FilmCanisterIconLightDuotone, FilmCanisterIconRegular as FilmCanisterIconRegularDuotone, FilmCanisterIconThin as FilmCanisterIconThinDuotone } from "../static/duotone/f.js";
import { FilmCanisterIconLight as FilmCanisterIconLightSharp, FilmCanisterIconRegular as FilmCanisterIconRegularSharp, FilmCanisterIconSolid as FilmCanisterIconSolidSharp, FilmCanisterIconThin as FilmCanisterIconThinSharp } from "../static/sharp/f.js";
import { FilmCanisterIconLight as FilmCanisterIconLightSharpDuotone, FilmCanisterIconRegular as FilmCanisterIconRegularSharpDuotone, FilmCanisterIconSolid as FilmCanisterIconSolidSharpDuotone, FilmCanisterIconThin as FilmCanisterIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilmCanisterIconLightClassic,
    "regular": FilmCanisterIconRegularClassic,
    "solid": FilmCanisterIconSolidClassic,
    "thin": FilmCanisterIconThinClassic,
  },
  "duotone": {
    "default": FilmCanisterIconDefaultDuotone,
    "light": FilmCanisterIconLightDuotone,
    "regular": FilmCanisterIconRegularDuotone,
    "thin": FilmCanisterIconThinDuotone,
  },
  "sharp": {
    "light": FilmCanisterIconLightSharp,
    "regular": FilmCanisterIconRegularSharp,
    "solid": FilmCanisterIconSolidSharp,
    "thin": FilmCanisterIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilmCanisterIconLightSharpDuotone,
    "regular": FilmCanisterIconRegularSharpDuotone,
    "solid": FilmCanisterIconSolidSharpDuotone,
    "thin": FilmCanisterIconThinSharpDuotone,
  },
};

export const FilmCanisterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
