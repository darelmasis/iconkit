import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectanglePortraitIconRegular as RectanglePortraitIconRegularChisel } from "../static/chisel/r.js";
import { RectanglePortraitIconLight as RectanglePortraitIconLightClassic, RectanglePortraitIconRegular as RectanglePortraitIconRegularClassic, RectanglePortraitIconSolid as RectanglePortraitIconSolidClassic, RectanglePortraitIconThin as RectanglePortraitIconThinClassic } from "../static/classic/r.js";
import { RectanglePortraitIconLight as RectanglePortraitIconLightDuotone, RectanglePortraitIconRegular as RectanglePortraitIconRegularDuotone, RectanglePortraitIconThin as RectanglePortraitIconThinDuotone } from "../static/duotone/r.js";
import { RectanglePortraitIconSolid as RectanglePortraitIconSolidEtch } from "../static/etch/r.js";
import { RectanglePortraitIconThin as RectanglePortraitIconThinGraphite } from "../static/graphite/r.js";
import { RectanglePortraitIconDuoRegular as RectanglePortraitIconDuoRegularJelly, RectanglePortraitIconFillRegular as RectanglePortraitIconFillRegularJelly, RectanglePortraitIconRegular as RectanglePortraitIconRegularJelly } from "../static/jelly/r.js";
import { RectanglePortraitIconSolid as RectanglePortraitIconSolidMosaic } from "../static/mosaic/r.js";
import { RectanglePortraitIconDuoSolid as RectanglePortraitIconDuoSolidNotdog, RectanglePortraitIconSolid as RectanglePortraitIconSolidNotdog } from "../static/notdog/r.js";
import { RectanglePortraitIconRegular as RectanglePortraitIconRegularPixel } from "../static/pixel/r.js";
import { RectanglePortraitIconLight as RectanglePortraitIconLightSharp, RectanglePortraitIconRegular as RectanglePortraitIconRegularSharp, RectanglePortraitIconSolid as RectanglePortraitIconSolidSharp, RectanglePortraitIconThin as RectanglePortraitIconThinSharp } from "../static/sharp/r.js";
import { RectanglePortraitIconLight as RectanglePortraitIconLightSharpDuotone, RectanglePortraitIconRegular as RectanglePortraitIconRegularSharpDuotone, RectanglePortraitIconThin as RectanglePortraitIconThinSharpDuotone } from "../static/sharp-duotone/r.js";
import { RectanglePortraitIconDuoRegular as RectanglePortraitIconDuoRegularSlab, RectanglePortraitIconPressDuoRegular as RectanglePortraitIconPressDuoRegularSlab, RectanglePortraitIconPressRegular as RectanglePortraitIconPressRegularSlab, RectanglePortraitIconRegular as RectanglePortraitIconRegularSlab } from "../static/slab/r.js";
import { RectanglePortraitIconLight as RectanglePortraitIconLightThumbprint } from "../static/thumbprint/r.js";
import { RectanglePortraitIconDuoSemibold as RectanglePortraitIconDuoSemiboldUtility, RectanglePortraitIconFillSemibold as RectanglePortraitIconFillSemiboldUtility, RectanglePortraitIconSemibold as RectanglePortraitIconSemiboldUtility } from "../static/utility/r.js";
import { RectanglePortraitIconSolid as RectanglePortraitIconSolidVellum } from "../static/vellum/r.js";
import { RectanglePortraitIconSemibold as RectanglePortraitIconSemiboldWhiteboard } from "../static/whiteboard/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": RectanglePortraitIconRegularChisel,
  },
  "classic": {
    "light": RectanglePortraitIconLightClassic,
    "regular": RectanglePortraitIconRegularClassic,
    "solid": RectanglePortraitIconSolidClassic,
    "thin": RectanglePortraitIconThinClassic,
  },
  "duotone": {
    "light": RectanglePortraitIconLightDuotone,
    "regular": RectanglePortraitIconRegularDuotone,
    "thin": RectanglePortraitIconThinDuotone,
  },
  "etch": {
    "solid": RectanglePortraitIconSolidEtch,
  },
  "graphite": {
    "thin": RectanglePortraitIconThinGraphite,
  },
  "jelly": {
    "duo-regular": RectanglePortraitIconDuoRegularJelly,
    "fill-regular": RectanglePortraitIconFillRegularJelly,
    "regular": RectanglePortraitIconRegularJelly,
  },
  "mosaic": {
    "solid": RectanglePortraitIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": RectanglePortraitIconDuoSolidNotdog,
    "solid": RectanglePortraitIconSolidNotdog,
  },
  "pixel": {
    "regular": RectanglePortraitIconRegularPixel,
  },
  "sharp": {
    "light": RectanglePortraitIconLightSharp,
    "regular": RectanglePortraitIconRegularSharp,
    "solid": RectanglePortraitIconSolidSharp,
    "thin": RectanglePortraitIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectanglePortraitIconLightSharpDuotone,
    "regular": RectanglePortraitIconRegularSharpDuotone,
    "thin": RectanglePortraitIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": RectanglePortraitIconDuoRegularSlab,
    "press-duo-regular": RectanglePortraitIconPressDuoRegularSlab,
    "press-regular": RectanglePortraitIconPressRegularSlab,
    "regular": RectanglePortraitIconRegularSlab,
  },
  "thumbprint": {
    "light": RectanglePortraitIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": RectanglePortraitIconDuoSemiboldUtility,
    "fill-semibold": RectanglePortraitIconFillSemiboldUtility,
    "semibold": RectanglePortraitIconSemiboldUtility,
  },
  "vellum": {
    "solid": RectanglePortraitIconSolidVellum,
  },
  "whiteboard": {
    "semibold": RectanglePortraitIconSemiboldWhiteboard,
  },
};

export const RectanglePortraitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
