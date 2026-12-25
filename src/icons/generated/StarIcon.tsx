import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarIconRegular as StarIconRegularChisel } from "../static/chisel/s.js";
import { StarIconLight as StarIconLightClassic, StarIconRegular as StarIconRegularClassic, StarIconSolid as StarIconSolidClassic, StarIconThin as StarIconThinClassic } from "../static/classic/s.js";
import { StarIconLight as StarIconLightDuotone, StarIconRegular as StarIconRegularDuotone, StarIconThin as StarIconThinDuotone } from "../static/duotone/s.js";
import { StarIconSolid as StarIconSolidEtch } from "../static/etch/s.js";
import { StarIconThin as StarIconThinGraphite } from "../static/graphite/s.js";
import { StarIconDuoRegular as StarIconDuoRegularJelly, StarIconFillRegular as StarIconFillRegularJelly, StarIconRegular as StarIconRegularJelly } from "../static/jelly/s.js";
import { StarIconSolid as StarIconSolidMosaic } from "../static/mosaic/s.js";
import { StarIconDuoSolid as StarIconDuoSolidNotdog, StarIconSolid as StarIconSolidNotdog } from "../static/notdog/s.js";
import { StarIconRegular as StarIconRegularPixel } from "../static/pixel/s.js";
import { StarIconLight as StarIconLightSharp, StarIconRegular as StarIconRegularSharp, StarIconSolid as StarIconSolidSharp, StarIconThin as StarIconThinSharp } from "../static/sharp/s.js";
import { StarIconLight as StarIconLightSharpDuotone, StarIconRegular as StarIconRegularSharpDuotone, StarIconThin as StarIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { StarIconDuoRegular as StarIconDuoRegularSlab, StarIconPressDuoRegular as StarIconPressDuoRegularSlab, StarIconPressRegular as StarIconPressRegularSlab, StarIconRegular as StarIconRegularSlab } from "../static/slab/s.js";
import { StarIconLight as StarIconLightThumbprint } from "../static/thumbprint/s.js";
import { StarIconDuoSemibold as StarIconDuoSemiboldUtility, StarIconFillSemibold as StarIconFillSemiboldUtility, StarIconSemibold as StarIconSemiboldUtility } from "../static/utility/s.js";
import { StarIconSolid as StarIconSolidVellum } from "../static/vellum/s.js";
import { StarIconSemibold as StarIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": StarIconRegularChisel,
  },
  "classic": {
    "light": StarIconLightClassic,
    "regular": StarIconRegularClassic,
    "solid": StarIconSolidClassic,
    "thin": StarIconThinClassic,
  },
  "duotone": {
    "light": StarIconLightDuotone,
    "regular": StarIconRegularDuotone,
    "thin": StarIconThinDuotone,
  },
  "etch": {
    "solid": StarIconSolidEtch,
  },
  "graphite": {
    "thin": StarIconThinGraphite,
  },
  "jelly": {
    "duo-regular": StarIconDuoRegularJelly,
    "fill-regular": StarIconFillRegularJelly,
    "regular": StarIconRegularJelly,
  },
  "mosaic": {
    "solid": StarIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": StarIconDuoSolidNotdog,
    "solid": StarIconSolidNotdog,
  },
  "pixel": {
    "regular": StarIconRegularPixel,
  },
  "sharp": {
    "light": StarIconLightSharp,
    "regular": StarIconRegularSharp,
    "solid": StarIconSolidSharp,
    "thin": StarIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarIconLightSharpDuotone,
    "regular": StarIconRegularSharpDuotone,
    "thin": StarIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": StarIconDuoRegularSlab,
    "press-duo-regular": StarIconPressDuoRegularSlab,
    "press-regular": StarIconPressRegularSlab,
    "regular": StarIconRegularSlab,
  },
  "thumbprint": {
    "light": StarIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": StarIconDuoSemiboldUtility,
    "fill-semibold": StarIconFillSemiboldUtility,
    "semibold": StarIconSemiboldUtility,
  },
  "vellum": {
    "solid": StarIconSolidVellum,
  },
  "whiteboard": {
    "semibold": StarIconSemiboldWhiteboard,
  },
};

export const StarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
