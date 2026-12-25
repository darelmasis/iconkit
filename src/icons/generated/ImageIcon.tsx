import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ImageIconRegular as ImageIconRegularChisel } from "../static/chisel/i.js";
import { ImageIconLight as ImageIconLightClassic, ImageIconRegular as ImageIconRegularClassic, ImageIconSolid as ImageIconSolidClassic, ImageIconThin as ImageIconThinClassic } from "../static/classic/i.js";
import { ImageIconDefault as ImageIconDefaultDuotone, ImageIconLight as ImageIconLightDuotone, ImageIconRegular as ImageIconRegularDuotone, ImageIconThin as ImageIconThinDuotone } from "../static/duotone/i.js";
import { ImageIconSolid as ImageIconSolidEtch } from "../static/etch/i.js";
import { ImageIconThin as ImageIconThinGraphite } from "../static/graphite/i.js";
import { ImageIconDuoRegular as ImageIconDuoRegularJelly, ImageIconFillRegular as ImageIconFillRegularJelly, ImageIconRegular as ImageIconRegularJelly } from "../static/jelly/i.js";
import { ImageIconSolid as ImageIconSolidMosaic } from "../static/mosaic/i.js";
import { ImageIconDuoSolid as ImageIconDuoSolidNotdog, ImageIconSolid as ImageIconSolidNotdog } from "../static/notdog/i.js";
import { ImageIconRegular as ImageIconRegularPixel } from "../static/pixel/i.js";
import { ImageIconLight as ImageIconLightSharp, ImageIconRegular as ImageIconRegularSharp, ImageIconSolid as ImageIconSolidSharp, ImageIconThin as ImageIconThinSharp } from "../static/sharp/i.js";
import { ImageIconLight as ImageIconLightSharpDuotone, ImageIconRegular as ImageIconRegularSharpDuotone, ImageIconSolid as ImageIconSolidSharpDuotone, ImageIconThin as ImageIconThinSharpDuotone } from "../static/sharp-duotone/i.js";
import { ImageIconDuoRegular as ImageIconDuoRegularSlab, ImageIconPressDuoRegular as ImageIconPressDuoRegularSlab, ImageIconPressRegular as ImageIconPressRegularSlab, ImageIconRegular as ImageIconRegularSlab } from "../static/slab/i.js";
import { ImageIconLight as ImageIconLightThumbprint } from "../static/thumbprint/i.js";
import { ImageIconDuoSemibold as ImageIconDuoSemiboldUtility, ImageIconFillSemibold as ImageIconFillSemiboldUtility, ImageIconSemibold as ImageIconSemiboldUtility } from "../static/utility/i.js";
import { ImageIconSolid as ImageIconSolidVellum } from "../static/vellum/i.js";
import { ImageIconSemibold as ImageIconSemiboldWhiteboard } from "../static/whiteboard/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ImageIconRegularChisel,
  },
  "classic": {
    "light": ImageIconLightClassic,
    "regular": ImageIconRegularClassic,
    "solid": ImageIconSolidClassic,
    "thin": ImageIconThinClassic,
  },
  "duotone": {
    "default": ImageIconDefaultDuotone,
    "light": ImageIconLightDuotone,
    "regular": ImageIconRegularDuotone,
    "thin": ImageIconThinDuotone,
  },
  "etch": {
    "solid": ImageIconSolidEtch,
  },
  "graphite": {
    "thin": ImageIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ImageIconDuoRegularJelly,
    "fill-regular": ImageIconFillRegularJelly,
    "regular": ImageIconRegularJelly,
  },
  "mosaic": {
    "solid": ImageIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ImageIconDuoSolidNotdog,
    "solid": ImageIconSolidNotdog,
  },
  "pixel": {
    "regular": ImageIconRegularPixel,
  },
  "sharp": {
    "light": ImageIconLightSharp,
    "regular": ImageIconRegularSharp,
    "solid": ImageIconSolidSharp,
    "thin": ImageIconThinSharp,
  },
  "sharp-duotone": {
    "light": ImageIconLightSharpDuotone,
    "regular": ImageIconRegularSharpDuotone,
    "solid": ImageIconSolidSharpDuotone,
    "thin": ImageIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ImageIconDuoRegularSlab,
    "press-duo-regular": ImageIconPressDuoRegularSlab,
    "press-regular": ImageIconPressRegularSlab,
    "regular": ImageIconRegularSlab,
  },
  "thumbprint": {
    "light": ImageIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ImageIconDuoSemiboldUtility,
    "fill-semibold": ImageIconFillSemiboldUtility,
    "semibold": ImageIconSemiboldUtility,
  },
  "vellum": {
    "solid": ImageIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ImageIconSemiboldWhiteboard,
  },
};

export const ImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
