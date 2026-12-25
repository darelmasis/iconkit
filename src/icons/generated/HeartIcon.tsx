import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartIconRegular as HeartIconRegularChisel } from "../static/chisel/h.js";
import { HeartIconLight as HeartIconLightClassic, HeartIconRegular as HeartIconRegularClassic, HeartIconSolid as HeartIconSolidClassic, HeartIconThin as HeartIconThinClassic } from "../static/classic/h.js";
import { HeartIconLight as HeartIconLightDuotone, HeartIconRegular as HeartIconRegularDuotone, HeartIconThin as HeartIconThinDuotone } from "../static/duotone/h.js";
import { HeartIconSolid as HeartIconSolidEtch } from "../static/etch/h.js";
import { HeartIconThin as HeartIconThinGraphite } from "../static/graphite/h.js";
import { HeartIconDuoRegular as HeartIconDuoRegularJelly, HeartIconFillRegular as HeartIconFillRegularJelly, HeartIconRegular as HeartIconRegularJelly } from "../static/jelly/h.js";
import { HeartIconSolid as HeartIconSolidMosaic } from "../static/mosaic/h.js";
import { HeartIconDuoSolid as HeartIconDuoSolidNotdog, HeartIconSolid as HeartIconSolidNotdog } from "../static/notdog/h.js";
import { HeartIconRegular as HeartIconRegularPixel } from "../static/pixel/h.js";
import { HeartIconLight as HeartIconLightSharp, HeartIconRegular as HeartIconRegularSharp, HeartIconSolid as HeartIconSolidSharp, HeartIconThin as HeartIconThinSharp } from "../static/sharp/h.js";
import { HeartIconLight as HeartIconLightSharpDuotone, HeartIconRegular as HeartIconRegularSharpDuotone, HeartIconThin as HeartIconThinSharpDuotone } from "../static/sharp-duotone/h.js";
import { HeartIconDuoRegular as HeartIconDuoRegularSlab, HeartIconPressDuoRegular as HeartIconPressDuoRegularSlab, HeartIconPressRegular as HeartIconPressRegularSlab, HeartIconRegular as HeartIconRegularSlab } from "../static/slab/h.js";
import { HeartIconLight as HeartIconLightThumbprint } from "../static/thumbprint/h.js";
import { HeartIconDuoSemibold as HeartIconDuoSemiboldUtility, HeartIconFillSemibold as HeartIconFillSemiboldUtility, HeartIconSemibold as HeartIconSemiboldUtility } from "../static/utility/h.js";
import { HeartIconSolid as HeartIconSolidVellum } from "../static/vellum/h.js";
import { HeartIconSemibold as HeartIconSemiboldWhiteboard } from "../static/whiteboard/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": HeartIconRegularChisel,
  },
  "classic": {
    "light": HeartIconLightClassic,
    "regular": HeartIconRegularClassic,
    "solid": HeartIconSolidClassic,
    "thin": HeartIconThinClassic,
  },
  "duotone": {
    "light": HeartIconLightDuotone,
    "regular": HeartIconRegularDuotone,
    "thin": HeartIconThinDuotone,
  },
  "etch": {
    "solid": HeartIconSolidEtch,
  },
  "graphite": {
    "thin": HeartIconThinGraphite,
  },
  "jelly": {
    "duo-regular": HeartIconDuoRegularJelly,
    "fill-regular": HeartIconFillRegularJelly,
    "regular": HeartIconRegularJelly,
  },
  "mosaic": {
    "solid": HeartIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": HeartIconDuoSolidNotdog,
    "solid": HeartIconSolidNotdog,
  },
  "pixel": {
    "regular": HeartIconRegularPixel,
  },
  "sharp": {
    "light": HeartIconLightSharp,
    "regular": HeartIconRegularSharp,
    "solid": HeartIconSolidSharp,
    "thin": HeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartIconLightSharpDuotone,
    "regular": HeartIconRegularSharpDuotone,
    "thin": HeartIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": HeartIconDuoRegularSlab,
    "press-duo-regular": HeartIconPressDuoRegularSlab,
    "press-regular": HeartIconPressRegularSlab,
    "regular": HeartIconRegularSlab,
  },
  "thumbprint": {
    "light": HeartIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": HeartIconDuoSemiboldUtility,
    "fill-semibold": HeartIconFillSemiboldUtility,
    "semibold": HeartIconSemiboldUtility,
  },
  "vellum": {
    "solid": HeartIconSolidVellum,
  },
  "whiteboard": {
    "semibold": HeartIconSemiboldWhiteboard,
  },
};

export const HeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
