import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ForwardStepIconRegular as ForwardStepIconRegularChisel } from "../static/chisel/f.js";
import { ForwardStepIconLight as ForwardStepIconLightClassic, ForwardStepIconRegular as ForwardStepIconRegularClassic, ForwardStepIconSolid as ForwardStepIconSolidClassic, ForwardStepIconThin as ForwardStepIconThinClassic } from "../static/classic/f.js";
import { ForwardStepIconDefault as ForwardStepIconDefaultDuotone, ForwardStepIconLight as ForwardStepIconLightDuotone, ForwardStepIconRegular as ForwardStepIconRegularDuotone, ForwardStepIconThin as ForwardStepIconThinDuotone } from "../static/duotone/f.js";
import { ForwardStepIconSolid as ForwardStepIconSolidEtch } from "../static/etch/f.js";
import { ForwardStepIconThin as ForwardStepIconThinGraphite } from "../static/graphite/f.js";
import { ForwardStepIconDuoRegular as ForwardStepIconDuoRegularJelly, ForwardStepIconFillRegular as ForwardStepIconFillRegularJelly, ForwardStepIconRegular as ForwardStepIconRegularJelly } from "../static/jelly/f.js";
import { ForwardStepIconSolid as ForwardStepIconSolidMosaic } from "../static/mosaic/f.js";
import { ForwardStepIconDuoSolid as ForwardStepIconDuoSolidNotdog, ForwardStepIconSolid as ForwardStepIconSolidNotdog } from "../static/notdog/f.js";
import { ForwardStepIconRegular as ForwardStepIconRegularPixel } from "../static/pixel/f.js";
import { ForwardStepIconLight as ForwardStepIconLightSharp, ForwardStepIconRegular as ForwardStepIconRegularSharp, ForwardStepIconSolid as ForwardStepIconSolidSharp, ForwardStepIconThin as ForwardStepIconThinSharp } from "../static/sharp/f.js";
import { ForwardStepIconLight as ForwardStepIconLightSharpDuotone, ForwardStepIconRegular as ForwardStepIconRegularSharpDuotone, ForwardStepIconSolid as ForwardStepIconSolidSharpDuotone, ForwardStepIconThin as ForwardStepIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { ForwardStepIconDuoRegular as ForwardStepIconDuoRegularSlab, ForwardStepIconPressDuoRegular as ForwardStepIconPressDuoRegularSlab, ForwardStepIconPressRegular as ForwardStepIconPressRegularSlab, ForwardStepIconRegular as ForwardStepIconRegularSlab } from "../static/slab/f.js";
import { ForwardStepIconLight as ForwardStepIconLightThumbprint } from "../static/thumbprint/f.js";
import { ForwardStepIconDuoSemibold as ForwardStepIconDuoSemiboldUtility, ForwardStepIconFillSemibold as ForwardStepIconFillSemiboldUtility, ForwardStepIconSemibold as ForwardStepIconSemiboldUtility } from "../static/utility/f.js";
import { ForwardStepIconSolid as ForwardStepIconSolidVellum } from "../static/vellum/f.js";
import { ForwardStepIconSemibold as ForwardStepIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ForwardStepIconRegularChisel,
  },
  "classic": {
    "light": ForwardStepIconLightClassic,
    "regular": ForwardStepIconRegularClassic,
    "solid": ForwardStepIconSolidClassic,
    "thin": ForwardStepIconThinClassic,
  },
  "duotone": {
    "default": ForwardStepIconDefaultDuotone,
    "light": ForwardStepIconLightDuotone,
    "regular": ForwardStepIconRegularDuotone,
    "thin": ForwardStepIconThinDuotone,
  },
  "etch": {
    "solid": ForwardStepIconSolidEtch,
  },
  "graphite": {
    "thin": ForwardStepIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ForwardStepIconDuoRegularJelly,
    "fill-regular": ForwardStepIconFillRegularJelly,
    "regular": ForwardStepIconRegularJelly,
  },
  "mosaic": {
    "solid": ForwardStepIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ForwardStepIconDuoSolidNotdog,
    "solid": ForwardStepIconSolidNotdog,
  },
  "pixel": {
    "regular": ForwardStepIconRegularPixel,
  },
  "sharp": {
    "light": ForwardStepIconLightSharp,
    "regular": ForwardStepIconRegularSharp,
    "solid": ForwardStepIconSolidSharp,
    "thin": ForwardStepIconThinSharp,
  },
  "sharp-duotone": {
    "light": ForwardStepIconLightSharpDuotone,
    "regular": ForwardStepIconRegularSharpDuotone,
    "solid": ForwardStepIconSolidSharpDuotone,
    "thin": ForwardStepIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ForwardStepIconDuoRegularSlab,
    "press-duo-regular": ForwardStepIconPressDuoRegularSlab,
    "press-regular": ForwardStepIconPressRegularSlab,
    "regular": ForwardStepIconRegularSlab,
  },
  "thumbprint": {
    "light": ForwardStepIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ForwardStepIconDuoSemiboldUtility,
    "fill-semibold": ForwardStepIconFillSemiboldUtility,
    "semibold": ForwardStepIconSemiboldUtility,
  },
  "vellum": {
    "solid": ForwardStepIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ForwardStepIconSemiboldWhiteboard,
  },
};

export const ForwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
