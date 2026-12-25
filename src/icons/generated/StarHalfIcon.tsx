import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarHalfIconRegular as StarHalfIconRegularChisel } from "../static/chisel/s.js";
import { StarHalfIconLight as StarHalfIconLightClassic, StarHalfIconRegular as StarHalfIconRegularClassic, StarHalfIconSolid as StarHalfIconSolidClassic, StarHalfIconThin as StarHalfIconThinClassic } from "../static/classic/s.js";
import { StarHalfIconDefault as StarHalfIconDefaultDuotone, StarHalfIconLight as StarHalfIconLightDuotone, StarHalfIconRegular as StarHalfIconRegularDuotone, StarHalfIconThin as StarHalfIconThinDuotone } from "../static/duotone/s.js";
import { StarHalfIconSolid as StarHalfIconSolidEtch } from "../static/etch/s.js";
import { StarHalfIconThin as StarHalfIconThinGraphite } from "../static/graphite/s.js";
import { StarHalfIconDuoRegular as StarHalfIconDuoRegularJelly, StarHalfIconFillRegular as StarHalfIconFillRegularJelly, StarHalfIconRegular as StarHalfIconRegularJelly } from "../static/jelly/s.js";
import { StarHalfIconSolid as StarHalfIconSolidMosaic } from "../static/mosaic/s.js";
import { StarHalfIconDuoSolid as StarHalfIconDuoSolidNotdog, StarHalfIconSolid as StarHalfIconSolidNotdog } from "../static/notdog/s.js";
import { StarHalfIconRegular as StarHalfIconRegularPixel } from "../static/pixel/s.js";
import { StarHalfIconLight as StarHalfIconLightSharp, StarHalfIconRegular as StarHalfIconRegularSharp, StarHalfIconSolid as StarHalfIconSolidSharp, StarHalfIconThin as StarHalfIconThinSharp } from "../static/sharp/s.js";
import { StarHalfIconLight as StarHalfIconLightSharpDuotone, StarHalfIconRegular as StarHalfIconRegularSharpDuotone, StarHalfIconSolid as StarHalfIconSolidSharpDuotone, StarHalfIconThin as StarHalfIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { StarHalfIconDuoRegular as StarHalfIconDuoRegularSlab, StarHalfIconPressDuoRegular as StarHalfIconPressDuoRegularSlab, StarHalfIconPressRegular as StarHalfIconPressRegularSlab, StarHalfIconRegular as StarHalfIconRegularSlab } from "../static/slab/s.js";
import { StarHalfIconLight as StarHalfIconLightThumbprint } from "../static/thumbprint/s.js";
import { StarHalfIconDuoSemibold as StarHalfIconDuoSemiboldUtility, StarHalfIconFillSemibold as StarHalfIconFillSemiboldUtility, StarHalfIconSemibold as StarHalfIconSemiboldUtility } from "../static/utility/s.js";
import { StarHalfIconSolid as StarHalfIconSolidVellum } from "../static/vellum/s.js";
import { StarHalfIconSemibold as StarHalfIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": StarHalfIconRegularChisel,
  },
  "classic": {
    "light": StarHalfIconLightClassic,
    "regular": StarHalfIconRegularClassic,
    "solid": StarHalfIconSolidClassic,
    "thin": StarHalfIconThinClassic,
  },
  "duotone": {
    "default": StarHalfIconDefaultDuotone,
    "light": StarHalfIconLightDuotone,
    "regular": StarHalfIconRegularDuotone,
    "thin": StarHalfIconThinDuotone,
  },
  "etch": {
    "solid": StarHalfIconSolidEtch,
  },
  "graphite": {
    "thin": StarHalfIconThinGraphite,
  },
  "jelly": {
    "duo-regular": StarHalfIconDuoRegularJelly,
    "fill-regular": StarHalfIconFillRegularJelly,
    "regular": StarHalfIconRegularJelly,
  },
  "mosaic": {
    "solid": StarHalfIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": StarHalfIconDuoSolidNotdog,
    "solid": StarHalfIconSolidNotdog,
  },
  "pixel": {
    "regular": StarHalfIconRegularPixel,
  },
  "sharp": {
    "light": StarHalfIconLightSharp,
    "regular": StarHalfIconRegularSharp,
    "solid": StarHalfIconSolidSharp,
    "thin": StarHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarHalfIconLightSharpDuotone,
    "regular": StarHalfIconRegularSharpDuotone,
    "solid": StarHalfIconSolidSharpDuotone,
    "thin": StarHalfIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": StarHalfIconDuoRegularSlab,
    "press-duo-regular": StarHalfIconPressDuoRegularSlab,
    "press-regular": StarHalfIconPressRegularSlab,
    "regular": StarHalfIconRegularSlab,
  },
  "thumbprint": {
    "light": StarHalfIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": StarHalfIconDuoSemiboldUtility,
    "fill-semibold": StarHalfIconFillSemiboldUtility,
    "semibold": StarHalfIconSemiboldUtility,
  },
  "vellum": {
    "solid": StarHalfIconSolidVellum,
  },
  "whiteboard": {
    "semibold": StarHalfIconSemiboldWhiteboard,
  },
};

export const StarHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
