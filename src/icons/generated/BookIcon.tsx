import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookIconRegular as BookIconRegularChisel } from "../static/chisel/b.js";
import { BookIconLight as BookIconLightClassic, BookIconRegular as BookIconRegularClassic, BookIconSolid as BookIconSolidClassic, BookIconThin as BookIconThinClassic } from "../static/classic/b.js";
import { BookIconDefault as BookIconDefaultDuotone, BookIconLight as BookIconLightDuotone, BookIconRegular as BookIconRegularDuotone, BookIconThin as BookIconThinDuotone } from "../static/duotone/b.js";
import { BookIconSolid as BookIconSolidEtch } from "../static/etch/b.js";
import { BookIconThin as BookIconThinGraphite } from "../static/graphite/b.js";
import { BookIconDuoRegular as BookIconDuoRegularJelly, BookIconFillRegular as BookIconFillRegularJelly, BookIconRegular as BookIconRegularJelly } from "../static/jelly/b.js";
import { BookIconSolid as BookIconSolidMosaic } from "../static/mosaic/b.js";
import { BookIconDuoSolid as BookIconDuoSolidNotdog, BookIconSolid as BookIconSolidNotdog } from "../static/notdog/b.js";
import { BookIconRegular as BookIconRegularPixel } from "../static/pixel/b.js";
import { BookIconLight as BookIconLightSharp, BookIconRegular as BookIconRegularSharp, BookIconSolid as BookIconSolidSharp, BookIconThin as BookIconThinSharp } from "../static/sharp/b.js";
import { BookIconLight as BookIconLightSharpDuotone, BookIconRegular as BookIconRegularSharpDuotone, BookIconSolid as BookIconSolidSharpDuotone, BookIconThin as BookIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BookIconDuoRegular as BookIconDuoRegularSlab, BookIconPressDuoRegular as BookIconPressDuoRegularSlab, BookIconPressRegular as BookIconPressRegularSlab, BookIconRegular as BookIconRegularSlab } from "../static/slab/b.js";
import { BookIconLight as BookIconLightThumbprint } from "../static/thumbprint/b.js";
import { BookIconDuoSemibold as BookIconDuoSemiboldUtility, BookIconFillSemibold as BookIconFillSemiboldUtility, BookIconSemibold as BookIconSemiboldUtility } from "../static/utility/b.js";
import { BookIconSolid as BookIconSolidVellum } from "../static/vellum/b.js";
import { BookIconSemibold as BookIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BookIconRegularChisel,
  },
  "classic": {
    "light": BookIconLightClassic,
    "regular": BookIconRegularClassic,
    "solid": BookIconSolidClassic,
    "thin": BookIconThinClassic,
  },
  "duotone": {
    "default": BookIconDefaultDuotone,
    "light": BookIconLightDuotone,
    "regular": BookIconRegularDuotone,
    "thin": BookIconThinDuotone,
  },
  "etch": {
    "solid": BookIconSolidEtch,
  },
  "graphite": {
    "thin": BookIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BookIconDuoRegularJelly,
    "fill-regular": BookIconFillRegularJelly,
    "regular": BookIconRegularJelly,
  },
  "mosaic": {
    "solid": BookIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BookIconDuoSolidNotdog,
    "solid": BookIconSolidNotdog,
  },
  "pixel": {
    "regular": BookIconRegularPixel,
  },
  "sharp": {
    "light": BookIconLightSharp,
    "regular": BookIconRegularSharp,
    "solid": BookIconSolidSharp,
    "thin": BookIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookIconLightSharpDuotone,
    "regular": BookIconRegularSharpDuotone,
    "solid": BookIconSolidSharpDuotone,
    "thin": BookIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BookIconDuoRegularSlab,
    "press-duo-regular": BookIconPressDuoRegularSlab,
    "press-regular": BookIconPressRegularSlab,
    "regular": BookIconRegularSlab,
  },
  "thumbprint": {
    "light": BookIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BookIconDuoSemiboldUtility,
    "fill-semibold": BookIconFillSemiboldUtility,
    "semibold": BookIconSemiboldUtility,
  },
  "vellum": {
    "solid": BookIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BookIconSemiboldWhiteboard,
  },
};

export const BookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
