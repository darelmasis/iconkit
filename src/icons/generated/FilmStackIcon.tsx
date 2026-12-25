import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilmStackIconLight as FilmStackIconLightClassic, FilmStackIconRegular as FilmStackIconRegularClassic, FilmStackIconSolid as FilmStackIconSolidClassic, FilmStackIconThin as FilmStackIconThinClassic } from "../static/classic/f.js";
import { FilmStackIconDefault as FilmStackIconDefaultDuotone, FilmStackIconLight as FilmStackIconLightDuotone, FilmStackIconRegular as FilmStackIconRegularDuotone, FilmStackIconThin as FilmStackIconThinDuotone } from "../static/duotone/f.js";
import { FilmStackIconLight as FilmStackIconLightSharp, FilmStackIconRegular as FilmStackIconRegularSharp, FilmStackIconSolid as FilmStackIconSolidSharp, FilmStackIconThin as FilmStackIconThinSharp } from "../static/sharp/f.js";
import { FilmStackIconLight as FilmStackIconLightSharpDuotone, FilmStackIconRegular as FilmStackIconRegularSharpDuotone, FilmStackIconSolid as FilmStackIconSolidSharpDuotone, FilmStackIconThin as FilmStackIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilmStackIconLightClassic,
    "regular": FilmStackIconRegularClassic,
    "solid": FilmStackIconSolidClassic,
    "thin": FilmStackIconThinClassic,
  },
  "duotone": {
    "default": FilmStackIconDefaultDuotone,
    "light": FilmStackIconLightDuotone,
    "regular": FilmStackIconRegularDuotone,
    "thin": FilmStackIconThinDuotone,
  },
  "sharp": {
    "light": FilmStackIconLightSharp,
    "regular": FilmStackIconRegularSharp,
    "solid": FilmStackIconSolidSharp,
    "thin": FilmStackIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilmStackIconLightSharpDuotone,
    "regular": FilmStackIconRegularSharpDuotone,
    "solid": FilmStackIconSolidSharpDuotone,
    "thin": FilmStackIconThinSharpDuotone,
  },
};

export const FilmStackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
