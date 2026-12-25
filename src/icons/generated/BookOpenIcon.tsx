import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookOpenIconRegular as BookOpenIconRegularChisel } from "../static/chisel/b.js";
import { BookOpenIconLight as BookOpenIconLightClassic, BookOpenIconRegular as BookOpenIconRegularClassic, BookOpenIconSolid as BookOpenIconSolidClassic, BookOpenIconThin as BookOpenIconThinClassic } from "../static/classic/b.js";
import { BookOpenIconDefault as BookOpenIconDefaultDuotone, BookOpenIconLight as BookOpenIconLightDuotone, BookOpenIconRegular as BookOpenIconRegularDuotone, BookOpenIconThin as BookOpenIconThinDuotone } from "../static/duotone/b.js";
import { BookOpenIconSolid as BookOpenIconSolidEtch } from "../static/etch/b.js";
import { BookOpenIconThin as BookOpenIconThinGraphite } from "../static/graphite/b.js";
import { BookOpenIconDuoRegular as BookOpenIconDuoRegularJelly, BookOpenIconFillRegular as BookOpenIconFillRegularJelly, BookOpenIconRegular as BookOpenIconRegularJelly } from "../static/jelly/b.js";
import { BookOpenIconSolid as BookOpenIconSolidMosaic } from "../static/mosaic/b.js";
import { BookOpenIconDuoSolid as BookOpenIconDuoSolidNotdog, BookOpenIconSolid as BookOpenIconSolidNotdog } from "../static/notdog/b.js";
import { BookOpenIconRegular as BookOpenIconRegularPixel } from "../static/pixel/b.js";
import { BookOpenIconLight as BookOpenIconLightSharp, BookOpenIconRegular as BookOpenIconRegularSharp, BookOpenIconSolid as BookOpenIconSolidSharp, BookOpenIconThin as BookOpenIconThinSharp } from "../static/sharp/b.js";
import { BookOpenIconLight as BookOpenIconLightSharpDuotone, BookOpenIconRegular as BookOpenIconRegularSharpDuotone, BookOpenIconSolid as BookOpenIconSolidSharpDuotone, BookOpenIconThin as BookOpenIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BookOpenIconDuoRegular as BookOpenIconDuoRegularSlab, BookOpenIconPressDuoRegular as BookOpenIconPressDuoRegularSlab, BookOpenIconPressRegular as BookOpenIconPressRegularSlab, BookOpenIconRegular as BookOpenIconRegularSlab } from "../static/slab/b.js";
import { BookOpenIconLight as BookOpenIconLightThumbprint } from "../static/thumbprint/b.js";
import { BookOpenIconDuoSemibold as BookOpenIconDuoSemiboldUtility, BookOpenIconFillSemibold as BookOpenIconFillSemiboldUtility, BookOpenIconSemibold as BookOpenIconSemiboldUtility } from "../static/utility/b.js";
import { BookOpenIconSolid as BookOpenIconSolidVellum } from "../static/vellum/b.js";
import { BookOpenIconSemibold as BookOpenIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BookOpenIconRegularChisel,
  },
  "classic": {
    "light": BookOpenIconLightClassic,
    "regular": BookOpenIconRegularClassic,
    "solid": BookOpenIconSolidClassic,
    "thin": BookOpenIconThinClassic,
  },
  "duotone": {
    "default": BookOpenIconDefaultDuotone,
    "light": BookOpenIconLightDuotone,
    "regular": BookOpenIconRegularDuotone,
    "thin": BookOpenIconThinDuotone,
  },
  "etch": {
    "solid": BookOpenIconSolidEtch,
  },
  "graphite": {
    "thin": BookOpenIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BookOpenIconDuoRegularJelly,
    "fill-regular": BookOpenIconFillRegularJelly,
    "regular": BookOpenIconRegularJelly,
  },
  "mosaic": {
    "solid": BookOpenIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BookOpenIconDuoSolidNotdog,
    "solid": BookOpenIconSolidNotdog,
  },
  "pixel": {
    "regular": BookOpenIconRegularPixel,
  },
  "sharp": {
    "light": BookOpenIconLightSharp,
    "regular": BookOpenIconRegularSharp,
    "solid": BookOpenIconSolidSharp,
    "thin": BookOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookOpenIconLightSharpDuotone,
    "regular": BookOpenIconRegularSharpDuotone,
    "solid": BookOpenIconSolidSharpDuotone,
    "thin": BookOpenIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BookOpenIconDuoRegularSlab,
    "press-duo-regular": BookOpenIconPressDuoRegularSlab,
    "press-regular": BookOpenIconPressRegularSlab,
    "regular": BookOpenIconRegularSlab,
  },
  "thumbprint": {
    "light": BookOpenIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BookOpenIconDuoSemiboldUtility,
    "fill-semibold": BookOpenIconFillSemiboldUtility,
    "semibold": BookOpenIconSemiboldUtility,
  },
  "vellum": {
    "solid": BookOpenIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BookOpenIconSemiboldWhiteboard,
  },
};

export const BookOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
