import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleTallIconRegular as RectangleTallIconRegularChisel } from "../static/chisel/r.js";
import { RectangleTallIconLight as RectangleTallIconLightClassic, RectangleTallIconRegular as RectangleTallIconRegularClassic, RectangleTallIconSolid as RectangleTallIconSolidClassic, RectangleTallIconThin as RectangleTallIconThinClassic } from "../static/classic/r.js";
import { RectangleTallIconLight as RectangleTallIconLightDuotone, RectangleTallIconRegular as RectangleTallIconRegularDuotone, RectangleTallIconThin as RectangleTallIconThinDuotone } from "../static/duotone/r.js";
import { RectangleTallIconSolid as RectangleTallIconSolidEtch } from "../static/etch/r.js";
import { RectangleTallIconThin as RectangleTallIconThinGraphite } from "../static/graphite/r.js";
import { RectangleTallIconDuoRegular as RectangleTallIconDuoRegularJelly, RectangleTallIconFillRegular as RectangleTallIconFillRegularJelly, RectangleTallIconRegular as RectangleTallIconRegularJelly } from "../static/jelly/r.js";
import { RectangleTallIconSolid as RectangleTallIconSolidMosaic } from "../static/mosaic/r.js";
import { RectangleTallIconDuoSolid as RectangleTallIconDuoSolidNotdog, RectangleTallIconSolid as RectangleTallIconSolidNotdog } from "../static/notdog/r.js";
import { RectangleTallIconRegular as RectangleTallIconRegularPixel } from "../static/pixel/r.js";
import { RectangleTallIconLight as RectangleTallIconLightSharp, RectangleTallIconRegular as RectangleTallIconRegularSharp, RectangleTallIconSolid as RectangleTallIconSolidSharp, RectangleTallIconThin as RectangleTallIconThinSharp } from "../static/sharp/r.js";
import { RectangleTallIconLight as RectangleTallIconLightSharpDuotone, RectangleTallIconRegular as RectangleTallIconRegularSharpDuotone, RectangleTallIconThin as RectangleTallIconThinSharpDuotone } from "../static/sharp-duotone/r.js";
import { RectangleTallIconDuoRegular as RectangleTallIconDuoRegularSlab, RectangleTallIconPressDuoRegular as RectangleTallIconPressDuoRegularSlab, RectangleTallIconPressRegular as RectangleTallIconPressRegularSlab, RectangleTallIconRegular as RectangleTallIconRegularSlab } from "../static/slab/r.js";
import { RectangleTallIconLight as RectangleTallIconLightThumbprint } from "../static/thumbprint/r.js";
import { RectangleTallIconDuoSemibold as RectangleTallIconDuoSemiboldUtility, RectangleTallIconFillSemibold as RectangleTallIconFillSemiboldUtility, RectangleTallIconSemibold as RectangleTallIconSemiboldUtility } from "../static/utility/r.js";
import { RectangleTallIconSolid as RectangleTallIconSolidVellum } from "../static/vellum/r.js";
import { RectangleTallIconSemibold as RectangleTallIconSemiboldWhiteboard } from "../static/whiteboard/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": RectangleTallIconRegularChisel,
  },
  "classic": {
    "light": RectangleTallIconLightClassic,
    "regular": RectangleTallIconRegularClassic,
    "solid": RectangleTallIconSolidClassic,
    "thin": RectangleTallIconThinClassic,
  },
  "duotone": {
    "light": RectangleTallIconLightDuotone,
    "regular": RectangleTallIconRegularDuotone,
    "thin": RectangleTallIconThinDuotone,
  },
  "etch": {
    "solid": RectangleTallIconSolidEtch,
  },
  "graphite": {
    "thin": RectangleTallIconThinGraphite,
  },
  "jelly": {
    "duo-regular": RectangleTallIconDuoRegularJelly,
    "fill-regular": RectangleTallIconFillRegularJelly,
    "regular": RectangleTallIconRegularJelly,
  },
  "mosaic": {
    "solid": RectangleTallIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": RectangleTallIconDuoSolidNotdog,
    "solid": RectangleTallIconSolidNotdog,
  },
  "pixel": {
    "regular": RectangleTallIconRegularPixel,
  },
  "sharp": {
    "light": RectangleTallIconLightSharp,
    "regular": RectangleTallIconRegularSharp,
    "solid": RectangleTallIconSolidSharp,
    "thin": RectangleTallIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleTallIconLightSharpDuotone,
    "regular": RectangleTallIconRegularSharpDuotone,
    "thin": RectangleTallIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": RectangleTallIconDuoRegularSlab,
    "press-duo-regular": RectangleTallIconPressDuoRegularSlab,
    "press-regular": RectangleTallIconPressRegularSlab,
    "regular": RectangleTallIconRegularSlab,
  },
  "thumbprint": {
    "light": RectangleTallIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": RectangleTallIconDuoSemiboldUtility,
    "fill-semibold": RectangleTallIconFillSemiboldUtility,
    "semibold": RectangleTallIconSemiboldUtility,
  },
  "vellum": {
    "solid": RectangleTallIconSolidVellum,
  },
  "whiteboard": {
    "semibold": RectangleTallIconSemiboldWhiteboard,
  },
};

export const RectangleTallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
