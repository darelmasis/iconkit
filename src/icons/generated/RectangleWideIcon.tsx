import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleWideIconRegular as RectangleWideIconRegularChisel } from "../static/chisel/r.js";
import { RectangleWideIconLight as RectangleWideIconLightClassic, RectangleWideIconRegular as RectangleWideIconRegularClassic, RectangleWideIconSolid as RectangleWideIconSolidClassic, RectangleWideIconThin as RectangleWideIconThinClassic } from "../static/classic/r.js";
import { RectangleWideIconLight as RectangleWideIconLightDuotone, RectangleWideIconRegular as RectangleWideIconRegularDuotone, RectangleWideIconThin as RectangleWideIconThinDuotone } from "../static/duotone/r.js";
import { RectangleWideIconSolid as RectangleWideIconSolidEtch } from "../static/etch/r.js";
import { RectangleWideIconThin as RectangleWideIconThinGraphite } from "../static/graphite/r.js";
import { RectangleWideIconDuoRegular as RectangleWideIconDuoRegularJelly, RectangleWideIconFillRegular as RectangleWideIconFillRegularJelly, RectangleWideIconRegular as RectangleWideIconRegularJelly } from "../static/jelly/r.js";
import { RectangleWideIconSolid as RectangleWideIconSolidMosaic } from "../static/mosaic/r.js";
import { RectangleWideIconDuoSolid as RectangleWideIconDuoSolidNotdog, RectangleWideIconSolid as RectangleWideIconSolidNotdog } from "../static/notdog/r.js";
import { RectangleWideIconRegular as RectangleWideIconRegularPixel } from "../static/pixel/r.js";
import { RectangleWideIconLight as RectangleWideIconLightSharp, RectangleWideIconRegular as RectangleWideIconRegularSharp, RectangleWideIconSolid as RectangleWideIconSolidSharp, RectangleWideIconThin as RectangleWideIconThinSharp } from "../static/sharp/r.js";
import { RectangleWideIconLight as RectangleWideIconLightSharpDuotone, RectangleWideIconRegular as RectangleWideIconRegularSharpDuotone, RectangleWideIconThin as RectangleWideIconThinSharpDuotone } from "../static/sharp-duotone/r.js";
import { RectangleWideIconDuoRegular as RectangleWideIconDuoRegularSlab, RectangleWideIconPressDuoRegular as RectangleWideIconPressDuoRegularSlab, RectangleWideIconPressRegular as RectangleWideIconPressRegularSlab, RectangleWideIconRegular as RectangleWideIconRegularSlab } from "../static/slab/r.js";
import { RectangleWideIconLight as RectangleWideIconLightThumbprint } from "../static/thumbprint/r.js";
import { RectangleWideIconDuoSemibold as RectangleWideIconDuoSemiboldUtility, RectangleWideIconFillSemibold as RectangleWideIconFillSemiboldUtility, RectangleWideIconSemibold as RectangleWideIconSemiboldUtility } from "../static/utility/r.js";
import { RectangleWideIconSolid as RectangleWideIconSolidVellum } from "../static/vellum/r.js";
import { RectangleWideIconSemibold as RectangleWideIconSemiboldWhiteboard } from "../static/whiteboard/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": RectangleWideIconRegularChisel,
  },
  "classic": {
    "light": RectangleWideIconLightClassic,
    "regular": RectangleWideIconRegularClassic,
    "solid": RectangleWideIconSolidClassic,
    "thin": RectangleWideIconThinClassic,
  },
  "duotone": {
    "light": RectangleWideIconLightDuotone,
    "regular": RectangleWideIconRegularDuotone,
    "thin": RectangleWideIconThinDuotone,
  },
  "etch": {
    "solid": RectangleWideIconSolidEtch,
  },
  "graphite": {
    "thin": RectangleWideIconThinGraphite,
  },
  "jelly": {
    "duo-regular": RectangleWideIconDuoRegularJelly,
    "fill-regular": RectangleWideIconFillRegularJelly,
    "regular": RectangleWideIconRegularJelly,
  },
  "mosaic": {
    "solid": RectangleWideIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": RectangleWideIconDuoSolidNotdog,
    "solid": RectangleWideIconSolidNotdog,
  },
  "pixel": {
    "regular": RectangleWideIconRegularPixel,
  },
  "sharp": {
    "light": RectangleWideIconLightSharp,
    "regular": RectangleWideIconRegularSharp,
    "solid": RectangleWideIconSolidSharp,
    "thin": RectangleWideIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleWideIconLightSharpDuotone,
    "regular": RectangleWideIconRegularSharpDuotone,
    "thin": RectangleWideIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": RectangleWideIconDuoRegularSlab,
    "press-duo-regular": RectangleWideIconPressDuoRegularSlab,
    "press-regular": RectangleWideIconPressRegularSlab,
    "regular": RectangleWideIconRegularSlab,
  },
  "thumbprint": {
    "light": RectangleWideIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": RectangleWideIconDuoSemiboldUtility,
    "fill-semibold": RectangleWideIconFillSemiboldUtility,
    "semibold": RectangleWideIconSemiboldUtility,
  },
  "vellum": {
    "solid": RectangleWideIconSolidVellum,
  },
  "whiteboard": {
    "semibold": RectangleWideIconSemiboldWhiteboard,
  },
};

export const RectangleWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
