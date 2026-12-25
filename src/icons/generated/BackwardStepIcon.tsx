import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BackwardStepIconRegular as BackwardStepIconRegularChisel } from "../static/chisel/b.js";
import { BackwardStepIconLight as BackwardStepIconLightClassic, BackwardStepIconRegular as BackwardStepIconRegularClassic, BackwardStepIconSolid as BackwardStepIconSolidClassic, BackwardStepIconThin as BackwardStepIconThinClassic } from "../static/classic/b.js";
import { BackwardStepIconDefault as BackwardStepIconDefaultDuotone, BackwardStepIconLight as BackwardStepIconLightDuotone, BackwardStepIconRegular as BackwardStepIconRegularDuotone, BackwardStepIconThin as BackwardStepIconThinDuotone } from "../static/duotone/b.js";
import { BackwardStepIconSolid as BackwardStepIconSolidEtch } from "../static/etch/b.js";
import { BackwardStepIconThin as BackwardStepIconThinGraphite } from "../static/graphite/b.js";
import { BackwardStepIconDuoRegular as BackwardStepIconDuoRegularJelly, BackwardStepIconFillRegular as BackwardStepIconFillRegularJelly, BackwardStepIconRegular as BackwardStepIconRegularJelly } from "../static/jelly/b.js";
import { BackwardStepIconSolid as BackwardStepIconSolidMosaic } from "../static/mosaic/b.js";
import { BackwardStepIconDuoSolid as BackwardStepIconDuoSolidNotdog, BackwardStepIconSolid as BackwardStepIconSolidNotdog } from "../static/notdog/b.js";
import { BackwardStepIconRegular as BackwardStepIconRegularPixel } from "../static/pixel/b.js";
import { BackwardStepIconLight as BackwardStepIconLightSharp, BackwardStepIconRegular as BackwardStepIconRegularSharp, BackwardStepIconSolid as BackwardStepIconSolidSharp, BackwardStepIconThin as BackwardStepIconThinSharp } from "../static/sharp/b.js";
import { BackwardStepIconLight as BackwardStepIconLightSharpDuotone, BackwardStepIconRegular as BackwardStepIconRegularSharpDuotone, BackwardStepIconSolid as BackwardStepIconSolidSharpDuotone, BackwardStepIconThin as BackwardStepIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BackwardStepIconDuoRegular as BackwardStepIconDuoRegularSlab, BackwardStepIconPressDuoRegular as BackwardStepIconPressDuoRegularSlab, BackwardStepIconPressRegular as BackwardStepIconPressRegularSlab, BackwardStepIconRegular as BackwardStepIconRegularSlab } from "../static/slab/b.js";
import { BackwardStepIconLight as BackwardStepIconLightThumbprint } from "../static/thumbprint/b.js";
import { BackwardStepIconDuoSemibold as BackwardStepIconDuoSemiboldUtility, BackwardStepIconFillSemibold as BackwardStepIconFillSemiboldUtility, BackwardStepIconSemibold as BackwardStepIconSemiboldUtility } from "../static/utility/b.js";
import { BackwardStepIconSolid as BackwardStepIconSolidVellum } from "../static/vellum/b.js";
import { BackwardStepIconSemibold as BackwardStepIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BackwardStepIconRegularChisel,
  },
  "classic": {
    "light": BackwardStepIconLightClassic,
    "regular": BackwardStepIconRegularClassic,
    "solid": BackwardStepIconSolidClassic,
    "thin": BackwardStepIconThinClassic,
  },
  "duotone": {
    "default": BackwardStepIconDefaultDuotone,
    "light": BackwardStepIconLightDuotone,
    "regular": BackwardStepIconRegularDuotone,
    "thin": BackwardStepIconThinDuotone,
  },
  "etch": {
    "solid": BackwardStepIconSolidEtch,
  },
  "graphite": {
    "thin": BackwardStepIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BackwardStepIconDuoRegularJelly,
    "fill-regular": BackwardStepIconFillRegularJelly,
    "regular": BackwardStepIconRegularJelly,
  },
  "mosaic": {
    "solid": BackwardStepIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BackwardStepIconDuoSolidNotdog,
    "solid": BackwardStepIconSolidNotdog,
  },
  "pixel": {
    "regular": BackwardStepIconRegularPixel,
  },
  "sharp": {
    "light": BackwardStepIconLightSharp,
    "regular": BackwardStepIconRegularSharp,
    "solid": BackwardStepIconSolidSharp,
    "thin": BackwardStepIconThinSharp,
  },
  "sharp-duotone": {
    "light": BackwardStepIconLightSharpDuotone,
    "regular": BackwardStepIconRegularSharpDuotone,
    "solid": BackwardStepIconSolidSharpDuotone,
    "thin": BackwardStepIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BackwardStepIconDuoRegularSlab,
    "press-duo-regular": BackwardStepIconPressDuoRegularSlab,
    "press-regular": BackwardStepIconPressRegularSlab,
    "regular": BackwardStepIconRegularSlab,
  },
  "thumbprint": {
    "light": BackwardStepIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BackwardStepIconDuoSemiboldUtility,
    "fill-semibold": BackwardStepIconFillSemiboldUtility,
    "semibold": BackwardStepIconSemiboldUtility,
  },
  "vellum": {
    "solid": BackwardStepIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BackwardStepIconSemiboldWhiteboard,
  },
};

export const BackwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
