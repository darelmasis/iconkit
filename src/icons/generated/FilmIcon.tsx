import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilmIconRegular as FilmIconRegularChisel } from "../static/chisel/f.js";
import { FilmIconLight as FilmIconLightClassic, FilmIconRegular as FilmIconRegularClassic, FilmIconSolid as FilmIconSolidClassic, FilmIconThin as FilmIconThinClassic } from "../static/classic/f.js";
import { FilmIconDefault as FilmIconDefaultDuotone, FilmIconLight as FilmIconLightDuotone, FilmIconRegular as FilmIconRegularDuotone, FilmIconThin as FilmIconThinDuotone } from "../static/duotone/f.js";
import { FilmIconSolid as FilmIconSolidEtch } from "../static/etch/f.js";
import { FilmIconThin as FilmIconThinGraphite } from "../static/graphite/f.js";
import { FilmIconDuoRegular as FilmIconDuoRegularJelly, FilmIconFillRegular as FilmIconFillRegularJelly, FilmIconRegular as FilmIconRegularJelly } from "../static/jelly/f.js";
import { FilmIconSolid as FilmIconSolidMosaic } from "../static/mosaic/f.js";
import { FilmIconDuoSolid as FilmIconDuoSolidNotdog, FilmIconSolid as FilmIconSolidNotdog } from "../static/notdog/f.js";
import { FilmIconRegular as FilmIconRegularPixel } from "../static/pixel/f.js";
import { FilmIconLight as FilmIconLightSharp, FilmIconRegular as FilmIconRegularSharp, FilmIconSolid as FilmIconSolidSharp, FilmIconThin as FilmIconThinSharp } from "../static/sharp/f.js";
import { FilmIconLight as FilmIconLightSharpDuotone, FilmIconRegular as FilmIconRegularSharpDuotone, FilmIconSolid as FilmIconSolidSharpDuotone, FilmIconThin as FilmIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FilmIconDuoRegular as FilmIconDuoRegularSlab, FilmIconPressDuoRegular as FilmIconPressDuoRegularSlab, FilmIconPressRegular as FilmIconPressRegularSlab, FilmIconRegular as FilmIconRegularSlab } from "../static/slab/f.js";
import { FilmIconLight as FilmIconLightThumbprint } from "../static/thumbprint/f.js";
import { FilmIconDuoSemibold as FilmIconDuoSemiboldUtility, FilmIconFillSemibold as FilmIconFillSemiboldUtility, FilmIconSemibold as FilmIconSemiboldUtility } from "../static/utility/f.js";
import { FilmIconSolid as FilmIconSolidVellum } from "../static/vellum/f.js";
import { FilmIconSemibold as FilmIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FilmIconRegularChisel,
  },
  "classic": {
    "light": FilmIconLightClassic,
    "regular": FilmIconRegularClassic,
    "solid": FilmIconSolidClassic,
    "thin": FilmIconThinClassic,
  },
  "duotone": {
    "default": FilmIconDefaultDuotone,
    "light": FilmIconLightDuotone,
    "regular": FilmIconRegularDuotone,
    "thin": FilmIconThinDuotone,
  },
  "etch": {
    "solid": FilmIconSolidEtch,
  },
  "graphite": {
    "thin": FilmIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FilmIconDuoRegularJelly,
    "fill-regular": FilmIconFillRegularJelly,
    "regular": FilmIconRegularJelly,
  },
  "mosaic": {
    "solid": FilmIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FilmIconDuoSolidNotdog,
    "solid": FilmIconSolidNotdog,
  },
  "pixel": {
    "regular": FilmIconRegularPixel,
  },
  "sharp": {
    "light": FilmIconLightSharp,
    "regular": FilmIconRegularSharp,
    "solid": FilmIconSolidSharp,
    "thin": FilmIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilmIconLightSharpDuotone,
    "regular": FilmIconRegularSharpDuotone,
    "solid": FilmIconSolidSharpDuotone,
    "thin": FilmIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FilmIconDuoRegularSlab,
    "press-duo-regular": FilmIconPressDuoRegularSlab,
    "press-regular": FilmIconPressRegularSlab,
    "regular": FilmIconRegularSlab,
  },
  "thumbprint": {
    "light": FilmIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FilmIconDuoSemiboldUtility,
    "fill-semibold": FilmIconFillSemiboldUtility,
    "semibold": FilmIconSemiboldUtility,
  },
  "vellum": {
    "solid": FilmIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FilmIconSemiboldWhiteboard,
  },
};

export const FilmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
