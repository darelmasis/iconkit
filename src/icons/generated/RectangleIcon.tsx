import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleIconRegular as RectangleIconRegularChisel } from "../static/chisel/r.js";
import { RectangleIconLight as RectangleIconLightClassic, RectangleIconRegular as RectangleIconRegularClassic, RectangleIconSolid as RectangleIconSolidClassic, RectangleIconThin as RectangleIconThinClassic } from "../static/classic/r.js";
import { RectangleIconLight as RectangleIconLightDuotone, RectangleIconRegular as RectangleIconRegularDuotone, RectangleIconThin as RectangleIconThinDuotone } from "../static/duotone/r.js";
import { RectangleIconSolid as RectangleIconSolidEtch } from "../static/etch/r.js";
import { RectangleIconThin as RectangleIconThinGraphite } from "../static/graphite/r.js";
import { RectangleIconDuoRegular as RectangleIconDuoRegularJelly, RectangleIconFillRegular as RectangleIconFillRegularJelly, RectangleIconRegular as RectangleIconRegularJelly } from "../static/jelly/r.js";
import { RectangleIconSolid as RectangleIconSolidMosaic } from "../static/mosaic/r.js";
import { RectangleIconDuoSolid as RectangleIconDuoSolidNotdog, RectangleIconSolid as RectangleIconSolidNotdog } from "../static/notdog/r.js";
import { RectangleIconRegular as RectangleIconRegularPixel } from "../static/pixel/r.js";
import { RectangleIconLight as RectangleIconLightSharp, RectangleIconRegular as RectangleIconRegularSharp, RectangleIconSolid as RectangleIconSolidSharp, RectangleIconThin as RectangleIconThinSharp } from "../static/sharp/r.js";
import { RectangleIconLight as RectangleIconLightSharpDuotone, RectangleIconRegular as RectangleIconRegularSharpDuotone, RectangleIconThin as RectangleIconThinSharpDuotone } from "../static/sharp-duotone/r.js";
import { RectangleIconDuoRegular as RectangleIconDuoRegularSlab, RectangleIconPressDuoRegular as RectangleIconPressDuoRegularSlab, RectangleIconPressRegular as RectangleIconPressRegularSlab, RectangleIconRegular as RectangleIconRegularSlab } from "../static/slab/r.js";
import { RectangleIconLight as RectangleIconLightThumbprint } from "../static/thumbprint/r.js";
import { RectangleIconDuoSemibold as RectangleIconDuoSemiboldUtility, RectangleIconFillSemibold as RectangleIconFillSemiboldUtility, RectangleIconSemibold as RectangleIconSemiboldUtility } from "../static/utility/r.js";
import { RectangleIconSolid as RectangleIconSolidVellum } from "../static/vellum/r.js";
import { RectangleIconSemibold as RectangleIconSemiboldWhiteboard } from "../static/whiteboard/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": RectangleIconRegularChisel,
  },
  "classic": {
    "light": RectangleIconLightClassic,
    "regular": RectangleIconRegularClassic,
    "solid": RectangleIconSolidClassic,
    "thin": RectangleIconThinClassic,
  },
  "duotone": {
    "light": RectangleIconLightDuotone,
    "regular": RectangleIconRegularDuotone,
    "thin": RectangleIconThinDuotone,
  },
  "etch": {
    "solid": RectangleIconSolidEtch,
  },
  "graphite": {
    "thin": RectangleIconThinGraphite,
  },
  "jelly": {
    "duo-regular": RectangleIconDuoRegularJelly,
    "fill-regular": RectangleIconFillRegularJelly,
    "regular": RectangleIconRegularJelly,
  },
  "mosaic": {
    "solid": RectangleIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": RectangleIconDuoSolidNotdog,
    "solid": RectangleIconSolidNotdog,
  },
  "pixel": {
    "regular": RectangleIconRegularPixel,
  },
  "sharp": {
    "light": RectangleIconLightSharp,
    "regular": RectangleIconRegularSharp,
    "solid": RectangleIconSolidSharp,
    "thin": RectangleIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleIconLightSharpDuotone,
    "regular": RectangleIconRegularSharpDuotone,
    "thin": RectangleIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": RectangleIconDuoRegularSlab,
    "press-duo-regular": RectangleIconPressDuoRegularSlab,
    "press-regular": RectangleIconPressRegularSlab,
    "regular": RectangleIconRegularSlab,
  },
  "thumbprint": {
    "light": RectangleIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": RectangleIconDuoSemiboldUtility,
    "fill-semibold": RectangleIconFillSemiboldUtility,
    "semibold": RectangleIconSemiboldUtility,
  },
  "vellum": {
    "solid": RectangleIconSolidVellum,
  },
  "whiteboard": {
    "semibold": RectangleIconSemiboldWhiteboard,
  },
};

export const RectangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
