import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandIconRegular as HandIconRegularChisel } from "../static/chisel/h.js";
import { HandIconLight as HandIconLightClassic, HandIconRegular as HandIconRegularClassic, HandIconSolid as HandIconSolidClassic, HandIconThin as HandIconThinClassic } from "../static/classic/h.js";
import { HandIconDefault as HandIconDefaultDuotone, HandIconLight as HandIconLightDuotone, HandIconRegular as HandIconRegularDuotone, HandIconThin as HandIconThinDuotone } from "../static/duotone/h.js";
import { HandIconSolid as HandIconSolidEtch } from "../static/etch/h.js";
import { HandIconThin as HandIconThinGraphite } from "../static/graphite/h.js";
import { HandIconDuoRegular as HandIconDuoRegularJelly, HandIconFillRegular as HandIconFillRegularJelly, HandIconRegular as HandIconRegularJelly } from "../static/jelly/h.js";
import { HandIconSolid as HandIconSolidMosaic } from "../static/mosaic/h.js";
import { HandIconDuoSolid as HandIconDuoSolidNotdog, HandIconSolid as HandIconSolidNotdog } from "../static/notdog/h.js";
import { HandIconRegular as HandIconRegularPixel } from "../static/pixel/h.js";
import { HandIconLight as HandIconLightSharp, HandIconRegular as HandIconRegularSharp, HandIconSolid as HandIconSolidSharp, HandIconThin as HandIconThinSharp } from "../static/sharp/h.js";
import { HandIconLight as HandIconLightSharpDuotone, HandIconRegular as HandIconRegularSharpDuotone, HandIconSolid as HandIconSolidSharpDuotone, HandIconThin as HandIconThinSharpDuotone } from "../static/sharp-duotone/h.js";
import { HandIconDuoRegular as HandIconDuoRegularSlab, HandIconPressDuoRegular as HandIconPressDuoRegularSlab, HandIconPressRegular as HandIconPressRegularSlab, HandIconRegular as HandIconRegularSlab } from "../static/slab/h.js";
import { HandIconLight as HandIconLightThumbprint } from "../static/thumbprint/h.js";
import { HandIconDuoSemibold as HandIconDuoSemiboldUtility, HandIconFillSemibold as HandIconFillSemiboldUtility, HandIconSemibold as HandIconSemiboldUtility } from "../static/utility/h.js";
import { HandIconSolid as HandIconSolidVellum } from "../static/vellum/h.js";
import { HandIconSemibold as HandIconSemiboldWhiteboard } from "../static/whiteboard/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": HandIconRegularChisel,
  },
  "classic": {
    "light": HandIconLightClassic,
    "regular": HandIconRegularClassic,
    "solid": HandIconSolidClassic,
    "thin": HandIconThinClassic,
  },
  "duotone": {
    "default": HandIconDefaultDuotone,
    "light": HandIconLightDuotone,
    "regular": HandIconRegularDuotone,
    "thin": HandIconThinDuotone,
  },
  "etch": {
    "solid": HandIconSolidEtch,
  },
  "graphite": {
    "thin": HandIconThinGraphite,
  },
  "jelly": {
    "duo-regular": HandIconDuoRegularJelly,
    "fill-regular": HandIconFillRegularJelly,
    "regular": HandIconRegularJelly,
  },
  "mosaic": {
    "solid": HandIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": HandIconDuoSolidNotdog,
    "solid": HandIconSolidNotdog,
  },
  "pixel": {
    "regular": HandIconRegularPixel,
  },
  "sharp": {
    "light": HandIconLightSharp,
    "regular": HandIconRegularSharp,
    "solid": HandIconSolidSharp,
    "thin": HandIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandIconLightSharpDuotone,
    "regular": HandIconRegularSharpDuotone,
    "solid": HandIconSolidSharpDuotone,
    "thin": HandIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": HandIconDuoRegularSlab,
    "press-duo-regular": HandIconPressDuoRegularSlab,
    "press-regular": HandIconPressRegularSlab,
    "regular": HandIconRegularSlab,
  },
  "thumbprint": {
    "light": HandIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": HandIconDuoSemiboldUtility,
    "fill-semibold": HandIconFillSemiboldUtility,
    "semibold": HandIconSemiboldUtility,
  },
  "vellum": {
    "solid": HandIconSolidVellum,
  },
  "whiteboard": {
    "semibold": HandIconSemiboldWhiteboard,
  },
};

export const HandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
