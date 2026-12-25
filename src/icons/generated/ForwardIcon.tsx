import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ForwardIconRegular as ForwardIconRegularChisel } from "../static/chisel/f.js";
import { ForwardIconLight as ForwardIconLightClassic, ForwardIconRegular as ForwardIconRegularClassic, ForwardIconSolid as ForwardIconSolidClassic, ForwardIconThin as ForwardIconThinClassic } from "../static/classic/f.js";
import { ForwardIconDefault as ForwardIconDefaultDuotone, ForwardIconLight as ForwardIconLightDuotone, ForwardIconRegular as ForwardIconRegularDuotone, ForwardIconThin as ForwardIconThinDuotone } from "../static/duotone/f.js";
import { ForwardIconSolid as ForwardIconSolidEtch } from "../static/etch/f.js";
import { ForwardIconThin as ForwardIconThinGraphite } from "../static/graphite/f.js";
import { ForwardIconDuoRegular as ForwardIconDuoRegularJelly, ForwardIconFillRegular as ForwardIconFillRegularJelly, ForwardIconRegular as ForwardIconRegularJelly } from "../static/jelly/f.js";
import { ForwardIconSolid as ForwardIconSolidMosaic } from "../static/mosaic/f.js";
import { ForwardIconDuoSolid as ForwardIconDuoSolidNotdog, ForwardIconSolid as ForwardIconSolidNotdog } from "../static/notdog/f.js";
import { ForwardIconRegular as ForwardIconRegularPixel } from "../static/pixel/f.js";
import { ForwardIconLight as ForwardIconLightSharp, ForwardIconRegular as ForwardIconRegularSharp, ForwardIconSolid as ForwardIconSolidSharp, ForwardIconThin as ForwardIconThinSharp } from "../static/sharp/f.js";
import { ForwardIconLight as ForwardIconLightSharpDuotone, ForwardIconRegular as ForwardIconRegularSharpDuotone, ForwardIconSolid as ForwardIconSolidSharpDuotone, ForwardIconThin as ForwardIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { ForwardIconDuoRegular as ForwardIconDuoRegularSlab, ForwardIconPressDuoRegular as ForwardIconPressDuoRegularSlab, ForwardIconPressRegular as ForwardIconPressRegularSlab, ForwardIconRegular as ForwardIconRegularSlab } from "../static/slab/f.js";
import { ForwardIconLight as ForwardIconLightThumbprint } from "../static/thumbprint/f.js";
import { ForwardIconDuoSemibold as ForwardIconDuoSemiboldUtility, ForwardIconFillSemibold as ForwardIconFillSemiboldUtility, ForwardIconSemibold as ForwardIconSemiboldUtility } from "../static/utility/f.js";
import { ForwardIconSolid as ForwardIconSolidVellum } from "../static/vellum/f.js";
import { ForwardIconSemibold as ForwardIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ForwardIconRegularChisel,
  },
  "classic": {
    "light": ForwardIconLightClassic,
    "regular": ForwardIconRegularClassic,
    "solid": ForwardIconSolidClassic,
    "thin": ForwardIconThinClassic,
  },
  "duotone": {
    "default": ForwardIconDefaultDuotone,
    "light": ForwardIconLightDuotone,
    "regular": ForwardIconRegularDuotone,
    "thin": ForwardIconThinDuotone,
  },
  "etch": {
    "solid": ForwardIconSolidEtch,
  },
  "graphite": {
    "thin": ForwardIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ForwardIconDuoRegularJelly,
    "fill-regular": ForwardIconFillRegularJelly,
    "regular": ForwardIconRegularJelly,
  },
  "mosaic": {
    "solid": ForwardIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ForwardIconDuoSolidNotdog,
    "solid": ForwardIconSolidNotdog,
  },
  "pixel": {
    "regular": ForwardIconRegularPixel,
  },
  "sharp": {
    "light": ForwardIconLightSharp,
    "regular": ForwardIconRegularSharp,
    "solid": ForwardIconSolidSharp,
    "thin": ForwardIconThinSharp,
  },
  "sharp-duotone": {
    "light": ForwardIconLightSharpDuotone,
    "regular": ForwardIconRegularSharpDuotone,
    "solid": ForwardIconSolidSharpDuotone,
    "thin": ForwardIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ForwardIconDuoRegularSlab,
    "press-duo-regular": ForwardIconPressDuoRegularSlab,
    "press-regular": ForwardIconPressRegularSlab,
    "regular": ForwardIconRegularSlab,
  },
  "thumbprint": {
    "light": ForwardIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ForwardIconDuoSemiboldUtility,
    "fill-semibold": ForwardIconFillSemiboldUtility,
    "semibold": ForwardIconSemiboldUtility,
  },
  "vellum": {
    "solid": ForwardIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ForwardIconSemiboldWhiteboard,
  },
};

export const ForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
