import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrainIconRegular as TrainIconRegularChisel } from "../static/chisel/t.js";
import { TrainIconLight as TrainIconLightClassic, TrainIconRegular as TrainIconRegularClassic, TrainIconSolid as TrainIconSolidClassic, TrainIconThin as TrainIconThinClassic } from "../static/classic/t.js";
import { TrainIconDefault as TrainIconDefaultDuotone, TrainIconLight as TrainIconLightDuotone, TrainIconRegular as TrainIconRegularDuotone, TrainIconThin as TrainIconThinDuotone } from "../static/duotone/t.js";
import { TrainIconSolid as TrainIconSolidEtch } from "../static/etch/t.js";
import { TrainIconThin as TrainIconThinGraphite } from "../static/graphite/t.js";
import { TrainIconDuoRegular as TrainIconDuoRegularJelly, TrainIconFillRegular as TrainIconFillRegularJelly, TrainIconRegular as TrainIconRegularJelly } from "../static/jelly/t.js";
import { TrainIconSolid as TrainIconSolidMosaic } from "../static/mosaic/t.js";
import { TrainIconDuoSolid as TrainIconDuoSolidNotdog, TrainIconSolid as TrainIconSolidNotdog } from "../static/notdog/t.js";
import { TrainIconRegular as TrainIconRegularPixel } from "../static/pixel/t.js";
import { TrainIconLight as TrainIconLightSharp, TrainIconRegular as TrainIconRegularSharp, TrainIconSolid as TrainIconSolidSharp, TrainIconThin as TrainIconThinSharp } from "../static/sharp/t.js";
import { TrainIconLight as TrainIconLightSharpDuotone, TrainIconRegular as TrainIconRegularSharpDuotone, TrainIconSolid as TrainIconSolidSharpDuotone, TrainIconThin as TrainIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TrainIconDuoRegular as TrainIconDuoRegularSlab, TrainIconPressDuoRegular as TrainIconPressDuoRegularSlab, TrainIconPressRegular as TrainIconPressRegularSlab, TrainIconRegular as TrainIconRegularSlab } from "../static/slab/t.js";
import { TrainIconLight as TrainIconLightThumbprint } from "../static/thumbprint/t.js";
import { TrainIconDuoSemibold as TrainIconDuoSemiboldUtility, TrainIconFillSemibold as TrainIconFillSemiboldUtility, TrainIconSemibold as TrainIconSemiboldUtility } from "../static/utility/t.js";
import { TrainIconSolid as TrainIconSolidVellum } from "../static/vellum/t.js";
import { TrainIconSemibold as TrainIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": TrainIconRegularChisel,
  },
  "classic": {
    "light": TrainIconLightClassic,
    "regular": TrainIconRegularClassic,
    "solid": TrainIconSolidClassic,
    "thin": TrainIconThinClassic,
  },
  "duotone": {
    "default": TrainIconDefaultDuotone,
    "light": TrainIconLightDuotone,
    "regular": TrainIconRegularDuotone,
    "thin": TrainIconThinDuotone,
  },
  "etch": {
    "solid": TrainIconSolidEtch,
  },
  "graphite": {
    "thin": TrainIconThinGraphite,
  },
  "jelly": {
    "duo-regular": TrainIconDuoRegularJelly,
    "fill-regular": TrainIconFillRegularJelly,
    "regular": TrainIconRegularJelly,
  },
  "mosaic": {
    "solid": TrainIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": TrainIconDuoSolidNotdog,
    "solid": TrainIconSolidNotdog,
  },
  "pixel": {
    "regular": TrainIconRegularPixel,
  },
  "sharp": {
    "light": TrainIconLightSharp,
    "regular": TrainIconRegularSharp,
    "solid": TrainIconSolidSharp,
    "thin": TrainIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrainIconLightSharpDuotone,
    "regular": TrainIconRegularSharpDuotone,
    "solid": TrainIconSolidSharpDuotone,
    "thin": TrainIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": TrainIconDuoRegularSlab,
    "press-duo-regular": TrainIconPressDuoRegularSlab,
    "press-regular": TrainIconPressRegularSlab,
    "regular": TrainIconRegularSlab,
  },
  "thumbprint": {
    "light": TrainIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": TrainIconDuoSemiboldUtility,
    "fill-semibold": TrainIconFillSemiboldUtility,
    "semibold": TrainIconSemiboldUtility,
  },
  "vellum": {
    "solid": TrainIconSolidVellum,
  },
  "whiteboard": {
    "semibold": TrainIconSemiboldWhiteboard,
  },
};

export const TrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
