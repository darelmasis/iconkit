import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShirtIconRegular as ShirtIconRegularChisel } from "../static/chisel/s.js";
import { ShirtIconLight as ShirtIconLightClassic, ShirtIconRegular as ShirtIconRegularClassic, ShirtIconSolid as ShirtIconSolidClassic, ShirtIconThin as ShirtIconThinClassic } from "../static/classic/s.js";
import { ShirtIconDefault as ShirtIconDefaultDuotone, ShirtIconLight as ShirtIconLightDuotone, ShirtIconRegular as ShirtIconRegularDuotone, ShirtIconThin as ShirtIconThinDuotone } from "../static/duotone/s.js";
import { ShirtIconSolid as ShirtIconSolidEtch } from "../static/etch/s.js";
import { ShirtIconThin as ShirtIconThinGraphite } from "../static/graphite/s.js";
import { ShirtIconDuoRegular as ShirtIconDuoRegularJelly, ShirtIconFillRegular as ShirtIconFillRegularJelly, ShirtIconRegular as ShirtIconRegularJelly } from "../static/jelly/s.js";
import { ShirtIconSolid as ShirtIconSolidMosaic } from "../static/mosaic/s.js";
import { ShirtIconDuoSolid as ShirtIconDuoSolidNotdog, ShirtIconSolid as ShirtIconSolidNotdog } from "../static/notdog/s.js";
import { ShirtIconRegular as ShirtIconRegularPixel } from "../static/pixel/s.js";
import { ShirtIconLight as ShirtIconLightSharp, ShirtIconRegular as ShirtIconRegularSharp, ShirtIconSolid as ShirtIconSolidSharp, ShirtIconThin as ShirtIconThinSharp } from "../static/sharp/s.js";
import { ShirtIconLight as ShirtIconLightSharpDuotone, ShirtIconRegular as ShirtIconRegularSharpDuotone, ShirtIconSolid as ShirtIconSolidSharpDuotone, ShirtIconThin as ShirtIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ShirtIconDuoRegular as ShirtIconDuoRegularSlab, ShirtIconPressDuoRegular as ShirtIconPressDuoRegularSlab, ShirtIconPressRegular as ShirtIconPressRegularSlab, ShirtIconRegular as ShirtIconRegularSlab } from "../static/slab/s.js";
import { ShirtIconLight as ShirtIconLightThumbprint } from "../static/thumbprint/s.js";
import { ShirtIconDuoSemibold as ShirtIconDuoSemiboldUtility, ShirtIconFillSemibold as ShirtIconFillSemiboldUtility, ShirtIconSemibold as ShirtIconSemiboldUtility } from "../static/utility/s.js";
import { ShirtIconSolid as ShirtIconSolidVellum } from "../static/vellum/s.js";
import { ShirtIconSemibold as ShirtIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ShirtIconRegularChisel,
  },
  "classic": {
    "light": ShirtIconLightClassic,
    "regular": ShirtIconRegularClassic,
    "solid": ShirtIconSolidClassic,
    "thin": ShirtIconThinClassic,
  },
  "duotone": {
    "default": ShirtIconDefaultDuotone,
    "light": ShirtIconLightDuotone,
    "regular": ShirtIconRegularDuotone,
    "thin": ShirtIconThinDuotone,
  },
  "etch": {
    "solid": ShirtIconSolidEtch,
  },
  "graphite": {
    "thin": ShirtIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ShirtIconDuoRegularJelly,
    "fill-regular": ShirtIconFillRegularJelly,
    "regular": ShirtIconRegularJelly,
  },
  "mosaic": {
    "solid": ShirtIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ShirtIconDuoSolidNotdog,
    "solid": ShirtIconSolidNotdog,
  },
  "pixel": {
    "regular": ShirtIconRegularPixel,
  },
  "sharp": {
    "light": ShirtIconLightSharp,
    "regular": ShirtIconRegularSharp,
    "solid": ShirtIconSolidSharp,
    "thin": ShirtIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShirtIconLightSharpDuotone,
    "regular": ShirtIconRegularSharpDuotone,
    "solid": ShirtIconSolidSharpDuotone,
    "thin": ShirtIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ShirtIconDuoRegularSlab,
    "press-duo-regular": ShirtIconPressDuoRegularSlab,
    "press-regular": ShirtIconPressRegularSlab,
    "regular": ShirtIconRegularSlab,
  },
  "thumbprint": {
    "light": ShirtIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ShirtIconDuoSemiboldUtility,
    "fill-semibold": ShirtIconFillSemiboldUtility,
    "semibold": ShirtIconSemiboldUtility,
  },
  "vellum": {
    "solid": ShirtIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ShirtIconSemiboldWhiteboard,
  },
};

export const ShirtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
