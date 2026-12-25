import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LayerGroupIconRegular as LayerGroupIconRegularChisel } from "../static/chisel/l.js";
import { LayerGroupIconLight as LayerGroupIconLightClassic, LayerGroupIconRegular as LayerGroupIconRegularClassic, LayerGroupIconSolid as LayerGroupIconSolidClassic, LayerGroupIconThin as LayerGroupIconThinClassic } from "../static/classic/l.js";
import { LayerGroupIconDefault as LayerGroupIconDefaultDuotone, LayerGroupIconLight as LayerGroupIconLightDuotone, LayerGroupIconRegular as LayerGroupIconRegularDuotone, LayerGroupIconThin as LayerGroupIconThinDuotone } from "../static/duotone/l.js";
import { LayerGroupIconSolid as LayerGroupIconSolidEtch } from "../static/etch/l.js";
import { LayerGroupIconThin as LayerGroupIconThinGraphite } from "../static/graphite/l.js";
import { LayerGroupIconDuoRegular as LayerGroupIconDuoRegularJelly, LayerGroupIconFillRegular as LayerGroupIconFillRegularJelly, LayerGroupIconRegular as LayerGroupIconRegularJelly } from "../static/jelly/l.js";
import { LayerGroupIconSolid as LayerGroupIconSolidMosaic } from "../static/mosaic/l.js";
import { LayerGroupIconDuoSolid as LayerGroupIconDuoSolidNotdog, LayerGroupIconSolid as LayerGroupIconSolidNotdog } from "../static/notdog/l.js";
import { LayerGroupIconRegular as LayerGroupIconRegularPixel } from "../static/pixel/l.js";
import { LayerGroupIconLight as LayerGroupIconLightSharp, LayerGroupIconRegular as LayerGroupIconRegularSharp, LayerGroupIconSolid as LayerGroupIconSolidSharp, LayerGroupIconThin as LayerGroupIconThinSharp } from "../static/sharp/l.js";
import { LayerGroupIconLight as LayerGroupIconLightSharpDuotone, LayerGroupIconRegular as LayerGroupIconRegularSharpDuotone, LayerGroupIconSolid as LayerGroupIconSolidSharpDuotone, LayerGroupIconThin as LayerGroupIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LayerGroupIconDuoRegular as LayerGroupIconDuoRegularSlab, LayerGroupIconPressDuoRegular as LayerGroupIconPressDuoRegularSlab, LayerGroupIconPressRegular as LayerGroupIconPressRegularSlab, LayerGroupIconRegular as LayerGroupIconRegularSlab } from "../static/slab/l.js";
import { LayerGroupIconLight as LayerGroupIconLightThumbprint } from "../static/thumbprint/l.js";
import { LayerGroupIconDuoSemibold as LayerGroupIconDuoSemiboldUtility, LayerGroupIconFillSemibold as LayerGroupIconFillSemiboldUtility, LayerGroupIconSemibold as LayerGroupIconSemiboldUtility } from "../static/utility/l.js";
import { LayerGroupIconSolid as LayerGroupIconSolidVellum } from "../static/vellum/l.js";
import { LayerGroupIconSemibold as LayerGroupIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LayerGroupIconRegularChisel,
  },
  "classic": {
    "light": LayerGroupIconLightClassic,
    "regular": LayerGroupIconRegularClassic,
    "solid": LayerGroupIconSolidClassic,
    "thin": LayerGroupIconThinClassic,
  },
  "duotone": {
    "default": LayerGroupIconDefaultDuotone,
    "light": LayerGroupIconLightDuotone,
    "regular": LayerGroupIconRegularDuotone,
    "thin": LayerGroupIconThinDuotone,
  },
  "etch": {
    "solid": LayerGroupIconSolidEtch,
  },
  "graphite": {
    "thin": LayerGroupIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LayerGroupIconDuoRegularJelly,
    "fill-regular": LayerGroupIconFillRegularJelly,
    "regular": LayerGroupIconRegularJelly,
  },
  "mosaic": {
    "solid": LayerGroupIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LayerGroupIconDuoSolidNotdog,
    "solid": LayerGroupIconSolidNotdog,
  },
  "pixel": {
    "regular": LayerGroupIconRegularPixel,
  },
  "sharp": {
    "light": LayerGroupIconLightSharp,
    "regular": LayerGroupIconRegularSharp,
    "solid": LayerGroupIconSolidSharp,
    "thin": LayerGroupIconThinSharp,
  },
  "sharp-duotone": {
    "light": LayerGroupIconLightSharpDuotone,
    "regular": LayerGroupIconRegularSharpDuotone,
    "solid": LayerGroupIconSolidSharpDuotone,
    "thin": LayerGroupIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LayerGroupIconDuoRegularSlab,
    "press-duo-regular": LayerGroupIconPressDuoRegularSlab,
    "press-regular": LayerGroupIconPressRegularSlab,
    "regular": LayerGroupIconRegularSlab,
  },
  "thumbprint": {
    "light": LayerGroupIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LayerGroupIconDuoSemiboldUtility,
    "fill-semibold": LayerGroupIconFillSemiboldUtility,
    "semibold": LayerGroupIconSemiboldUtility,
  },
  "vellum": {
    "solid": LayerGroupIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LayerGroupIconSemiboldWhiteboard,
  },
};

export const LayerGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
