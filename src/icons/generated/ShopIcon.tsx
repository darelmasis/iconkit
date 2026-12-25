import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShopIconRegular as ShopIconRegularChisel } from "../static/chisel/s.js";
import { ShopIconLight as ShopIconLightClassic, ShopIconRegular as ShopIconRegularClassic, ShopIconSolid as ShopIconSolidClassic, ShopIconThin as ShopIconThinClassic } from "../static/classic/s.js";
import { ShopIconDefault as ShopIconDefaultDuotone, ShopIconLight as ShopIconLightDuotone, ShopIconRegular as ShopIconRegularDuotone, ShopIconThin as ShopIconThinDuotone } from "../static/duotone/s.js";
import { ShopIconSolid as ShopIconSolidEtch } from "../static/etch/s.js";
import { ShopIconThin as ShopIconThinGraphite } from "../static/graphite/s.js";
import { ShopIconDuoRegular as ShopIconDuoRegularJelly, ShopIconFillRegular as ShopIconFillRegularJelly, ShopIconRegular as ShopIconRegularJelly } from "../static/jelly/s.js";
import { ShopIconSolid as ShopIconSolidMosaic } from "../static/mosaic/s.js";
import { ShopIconDuoSolid as ShopIconDuoSolidNotdog, ShopIconSolid as ShopIconSolidNotdog } from "../static/notdog/s.js";
import { ShopIconRegular as ShopIconRegularPixel } from "../static/pixel/s.js";
import { ShopIconLight as ShopIconLightSharp, ShopIconRegular as ShopIconRegularSharp, ShopIconSolid as ShopIconSolidSharp, ShopIconThin as ShopIconThinSharp } from "../static/sharp/s.js";
import { ShopIconLight as ShopIconLightSharpDuotone, ShopIconRegular as ShopIconRegularSharpDuotone, ShopIconSolid as ShopIconSolidSharpDuotone, ShopIconThin as ShopIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ShopIconDuoRegular as ShopIconDuoRegularSlab, ShopIconPressDuoRegular as ShopIconPressDuoRegularSlab, ShopIconPressRegular as ShopIconPressRegularSlab, ShopIconRegular as ShopIconRegularSlab } from "../static/slab/s.js";
import { ShopIconLight as ShopIconLightThumbprint } from "../static/thumbprint/s.js";
import { ShopIconDuoSemibold as ShopIconDuoSemiboldUtility, ShopIconFillSemibold as ShopIconFillSemiboldUtility, ShopIconSemibold as ShopIconSemiboldUtility } from "../static/utility/s.js";
import { ShopIconSolid as ShopIconSolidVellum } from "../static/vellum/s.js";
import { ShopIconSemibold as ShopIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ShopIconRegularChisel,
  },
  "classic": {
    "light": ShopIconLightClassic,
    "regular": ShopIconRegularClassic,
    "solid": ShopIconSolidClassic,
    "thin": ShopIconThinClassic,
  },
  "duotone": {
    "default": ShopIconDefaultDuotone,
    "light": ShopIconLightDuotone,
    "regular": ShopIconRegularDuotone,
    "thin": ShopIconThinDuotone,
  },
  "etch": {
    "solid": ShopIconSolidEtch,
  },
  "graphite": {
    "thin": ShopIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ShopIconDuoRegularJelly,
    "fill-regular": ShopIconFillRegularJelly,
    "regular": ShopIconRegularJelly,
  },
  "mosaic": {
    "solid": ShopIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ShopIconDuoSolidNotdog,
    "solid": ShopIconSolidNotdog,
  },
  "pixel": {
    "regular": ShopIconRegularPixel,
  },
  "sharp": {
    "light": ShopIconLightSharp,
    "regular": ShopIconRegularSharp,
    "solid": ShopIconSolidSharp,
    "thin": ShopIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShopIconLightSharpDuotone,
    "regular": ShopIconRegularSharpDuotone,
    "solid": ShopIconSolidSharpDuotone,
    "thin": ShopIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ShopIconDuoRegularSlab,
    "press-duo-regular": ShopIconPressDuoRegularSlab,
    "press-regular": ShopIconPressRegularSlab,
    "regular": ShopIconRegularSlab,
  },
  "thumbprint": {
    "light": ShopIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ShopIconDuoSemiboldUtility,
    "fill-semibold": ShopIconFillSemiboldUtility,
    "semibold": ShopIconSemiboldUtility,
  },
  "vellum": {
    "solid": ShopIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ShopIconSemiboldWhiteboard,
  },
};

export const ShopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
