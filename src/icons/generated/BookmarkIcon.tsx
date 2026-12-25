import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookmarkIconRegular as BookmarkIconRegularChisel } from "../static/chisel/b.js";
import { BookmarkIconLight as BookmarkIconLightClassic, BookmarkIconRegular as BookmarkIconRegularClassic, BookmarkIconSolid as BookmarkIconSolidClassic, BookmarkIconThin as BookmarkIconThinClassic } from "../static/classic/b.js";
import { BookmarkIconDefault as BookmarkIconDefaultDuotone, BookmarkIconLight as BookmarkIconLightDuotone, BookmarkIconRegular as BookmarkIconRegularDuotone, BookmarkIconThin as BookmarkIconThinDuotone } from "../static/duotone/b.js";
import { BookmarkIconSolid as BookmarkIconSolidEtch } from "../static/etch/b.js";
import { BookmarkIconThin as BookmarkIconThinGraphite } from "../static/graphite/b.js";
import { BookmarkIconDuoRegular as BookmarkIconDuoRegularJelly, BookmarkIconFillRegular as BookmarkIconFillRegularJelly, BookmarkIconRegular as BookmarkIconRegularJelly } from "../static/jelly/b.js";
import { BookmarkIconSolid as BookmarkIconSolidMosaic } from "../static/mosaic/b.js";
import { BookmarkIconDuoSolid as BookmarkIconDuoSolidNotdog, BookmarkIconSolid as BookmarkIconSolidNotdog } from "../static/notdog/b.js";
import { BookmarkIconRegular as BookmarkIconRegularPixel } from "../static/pixel/b.js";
import { BookmarkIconLight as BookmarkIconLightSharp, BookmarkIconRegular as BookmarkIconRegularSharp, BookmarkIconSolid as BookmarkIconSolidSharp, BookmarkIconThin as BookmarkIconThinSharp } from "../static/sharp/b.js";
import { BookmarkIconLight as BookmarkIconLightSharpDuotone, BookmarkIconRegular as BookmarkIconRegularSharpDuotone, BookmarkIconSolid as BookmarkIconSolidSharpDuotone, BookmarkIconThin as BookmarkIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BookmarkIconDuoRegular as BookmarkIconDuoRegularSlab, BookmarkIconPressDuoRegular as BookmarkIconPressDuoRegularSlab, BookmarkIconPressRegular as BookmarkIconPressRegularSlab, BookmarkIconRegular as BookmarkIconRegularSlab } from "../static/slab/b.js";
import { BookmarkIconLight as BookmarkIconLightThumbprint } from "../static/thumbprint/b.js";
import { BookmarkIconDuoSemibold as BookmarkIconDuoSemiboldUtility, BookmarkIconFillSemibold as BookmarkIconFillSemiboldUtility, BookmarkIconSemibold as BookmarkIconSemiboldUtility } from "../static/utility/b.js";
import { BookmarkIconSolid as BookmarkIconSolidVellum } from "../static/vellum/b.js";
import { BookmarkIconSemibold as BookmarkIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BookmarkIconRegularChisel,
  },
  "classic": {
    "light": BookmarkIconLightClassic,
    "regular": BookmarkIconRegularClassic,
    "solid": BookmarkIconSolidClassic,
    "thin": BookmarkIconThinClassic,
  },
  "duotone": {
    "default": BookmarkIconDefaultDuotone,
    "light": BookmarkIconLightDuotone,
    "regular": BookmarkIconRegularDuotone,
    "thin": BookmarkIconThinDuotone,
  },
  "etch": {
    "solid": BookmarkIconSolidEtch,
  },
  "graphite": {
    "thin": BookmarkIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BookmarkIconDuoRegularJelly,
    "fill-regular": BookmarkIconFillRegularJelly,
    "regular": BookmarkIconRegularJelly,
  },
  "mosaic": {
    "solid": BookmarkIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BookmarkIconDuoSolidNotdog,
    "solid": BookmarkIconSolidNotdog,
  },
  "pixel": {
    "regular": BookmarkIconRegularPixel,
  },
  "sharp": {
    "light": BookmarkIconLightSharp,
    "regular": BookmarkIconRegularSharp,
    "solid": BookmarkIconSolidSharp,
    "thin": BookmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookmarkIconLightSharpDuotone,
    "regular": BookmarkIconRegularSharpDuotone,
    "solid": BookmarkIconSolidSharpDuotone,
    "thin": BookmarkIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BookmarkIconDuoRegularSlab,
    "press-duo-regular": BookmarkIconPressDuoRegularSlab,
    "press-regular": BookmarkIconPressRegularSlab,
    "regular": BookmarkIconRegularSlab,
  },
  "thumbprint": {
    "light": BookmarkIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BookmarkIconDuoSemiboldUtility,
    "fill-semibold": BookmarkIconFillSemiboldUtility,
    "semibold": BookmarkIconSemiboldUtility,
  },
  "vellum": {
    "solid": BookmarkIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BookmarkIconSemiboldWhiteboard,
  },
};

export const BookmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
