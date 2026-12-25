import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImagesIconRegular as ImagesIconRegularChisel } from "../static/chisel/i.js";
import { ImagesIconLight as ImagesIconLightClassic, ImagesIconRegular as ImagesIconRegularClassic, ImagesIconSolid as ImagesIconSolidClassic, ImagesIconThin as ImagesIconThinClassic } from "../static/classic/i.js";
import { ImagesIconDefault as ImagesIconDefaultDuotone, ImagesIconLight as ImagesIconLightDuotone, ImagesIconRegular as ImagesIconRegularDuotone, ImagesIconThin as ImagesIconThinDuotone } from "../static/duotone/i.js";
import { ImagesIconSolid as ImagesIconSolidEtch } from "../static/etch/i.js";
import { ImagesIconThin as ImagesIconThinGraphite } from "../static/graphite/i.js";
import { ImagesIconDuoRegular as ImagesIconDuoRegularJelly, ImagesIconFillRegular as ImagesIconFillRegularJelly, ImagesIconRegular as ImagesIconRegularJelly } from "../static/jelly/i.js";
import { ImagesIconSolid as ImagesIconSolidMosaic } from "../static/mosaic/i.js";
import { ImagesIconDuoSolid as ImagesIconDuoSolidNotdog, ImagesIconSolid as ImagesIconSolidNotdog } from "../static/notdog/i.js";
import { ImagesIconRegular as ImagesIconRegularPixel } from "../static/pixel/i.js";
import { ImagesIconLight as ImagesIconLightSharp, ImagesIconRegular as ImagesIconRegularSharp, ImagesIconSolid as ImagesIconSolidSharp, ImagesIconThin as ImagesIconThinSharp } from "../static/sharp/i.js";
import { ImagesIconLight as ImagesIconLightSharpDuotone, ImagesIconRegular as ImagesIconRegularSharpDuotone, ImagesIconSolid as ImagesIconSolidSharpDuotone, ImagesIconThin as ImagesIconThinSharpDuotone } from "../static/sharp-duotone/i.js";
import { ImagesIconDuoRegular as ImagesIconDuoRegularSlab, ImagesIconPressDuoRegular as ImagesIconPressDuoRegularSlab, ImagesIconPressRegular as ImagesIconPressRegularSlab, ImagesIconRegular as ImagesIconRegularSlab } from "../static/slab/i.js";
import { ImagesIconLight as ImagesIconLightThumbprint } from "../static/thumbprint/i.js";
import { ImagesIconDuoSemibold as ImagesIconDuoSemiboldUtility, ImagesIconFillSemibold as ImagesIconFillSemiboldUtility, ImagesIconSemibold as ImagesIconSemiboldUtility } from "../static/utility/i.js";
import { ImagesIconSolid as ImagesIconSolidVellum } from "../static/vellum/i.js";
import { ImagesIconSemibold as ImagesIconSemiboldWhiteboard } from "../static/whiteboard/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ImagesIconRegularChisel,
  },
  "classic": {
    "light": ImagesIconLightClassic,
    "regular": ImagesIconRegularClassic,
    "solid": ImagesIconSolidClassic,
    "thin": ImagesIconThinClassic,
  },
  "duotone": {
    "default": ImagesIconDefaultDuotone,
    "light": ImagesIconLightDuotone,
    "regular": ImagesIconRegularDuotone,
    "thin": ImagesIconThinDuotone,
  },
  "etch": {
    "solid": ImagesIconSolidEtch,
  },
  "graphite": {
    "thin": ImagesIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ImagesIconDuoRegularJelly,
    "fill-regular": ImagesIconFillRegularJelly,
    "regular": ImagesIconRegularJelly,
  },
  "mosaic": {
    "solid": ImagesIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ImagesIconDuoSolidNotdog,
    "solid": ImagesIconSolidNotdog,
  },
  "pixel": {
    "regular": ImagesIconRegularPixel,
  },
  "sharp": {
    "light": ImagesIconLightSharp,
    "regular": ImagesIconRegularSharp,
    "solid": ImagesIconSolidSharp,
    "thin": ImagesIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImagesIconLightSharpDuotone,
    "regular": ImagesIconRegularSharpDuotone,
    "solid": ImagesIconSolidSharpDuotone,
    "thin": ImagesIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ImagesIconDuoRegularSlab,
    "press-duo-regular": ImagesIconPressDuoRegularSlab,
    "press-regular": ImagesIconPressRegularSlab,
    "regular": ImagesIconRegularSlab,
  },
  "thumbprint": {
    "light": ImagesIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ImagesIconDuoSemiboldUtility,
    "fill-semibold": ImagesIconFillSemiboldUtility,
    "semibold": ImagesIconSemiboldUtility,
  },
  "vellum": {
    "solid": ImagesIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ImagesIconSemiboldWhiteboard,
  },
};

export const ImagesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
