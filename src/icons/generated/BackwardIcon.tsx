import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BackwardIconRegular as BackwardIconRegularChisel } from "../static/chisel/b.js";
import { BackwardIconLight as BackwardIconLightClassic, BackwardIconRegular as BackwardIconRegularClassic, BackwardIconSolid as BackwardIconSolidClassic, BackwardIconThin as BackwardIconThinClassic } from "../static/classic/b.js";
import { BackwardIconDefault as BackwardIconDefaultDuotone, BackwardIconLight as BackwardIconLightDuotone, BackwardIconRegular as BackwardIconRegularDuotone, BackwardIconThin as BackwardIconThinDuotone } from "../static/duotone/b.js";
import { BackwardIconSolid as BackwardIconSolidEtch } from "../static/etch/b.js";
import { BackwardIconThin as BackwardIconThinGraphite } from "../static/graphite/b.js";
import { BackwardIconDuoRegular as BackwardIconDuoRegularJelly, BackwardIconFillRegular as BackwardIconFillRegularJelly, BackwardIconRegular as BackwardIconRegularJelly } from "../static/jelly/b.js";
import { BackwardIconSolid as BackwardIconSolidMosaic } from "../static/mosaic/b.js";
import { BackwardIconDuoSolid as BackwardIconDuoSolidNotdog, BackwardIconSolid as BackwardIconSolidNotdog } from "../static/notdog/b.js";
import { BackwardIconRegular as BackwardIconRegularPixel } from "../static/pixel/b.js";
import { BackwardIconLight as BackwardIconLightSharp, BackwardIconRegular as BackwardIconRegularSharp, BackwardIconSolid as BackwardIconSolidSharp, BackwardIconThin as BackwardIconThinSharp } from "../static/sharp/b.js";
import { BackwardIconLight as BackwardIconLightSharpDuotone, BackwardIconRegular as BackwardIconRegularSharpDuotone, BackwardIconSolid as BackwardIconSolidSharpDuotone, BackwardIconThin as BackwardIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BackwardIconDuoRegular as BackwardIconDuoRegularSlab, BackwardIconPressDuoRegular as BackwardIconPressDuoRegularSlab, BackwardIconPressRegular as BackwardIconPressRegularSlab, BackwardIconRegular as BackwardIconRegularSlab } from "../static/slab/b.js";
import { BackwardIconLight as BackwardIconLightThumbprint } from "../static/thumbprint/b.js";
import { BackwardIconDuoSemibold as BackwardIconDuoSemiboldUtility, BackwardIconFillSemibold as BackwardIconFillSemiboldUtility, BackwardIconSemibold as BackwardIconSemiboldUtility } from "../static/utility/b.js";
import { BackwardIconSolid as BackwardIconSolidVellum } from "../static/vellum/b.js";
import { BackwardIconSemibold as BackwardIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BackwardIconRegularChisel,
  },
  "classic": {
    "light": BackwardIconLightClassic,
    "regular": BackwardIconRegularClassic,
    "solid": BackwardIconSolidClassic,
    "thin": BackwardIconThinClassic,
  },
  "duotone": {
    "default": BackwardIconDefaultDuotone,
    "light": BackwardIconLightDuotone,
    "regular": BackwardIconRegularDuotone,
    "thin": BackwardIconThinDuotone,
  },
  "etch": {
    "solid": BackwardIconSolidEtch,
  },
  "graphite": {
    "thin": BackwardIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BackwardIconDuoRegularJelly,
    "fill-regular": BackwardIconFillRegularJelly,
    "regular": BackwardIconRegularJelly,
  },
  "mosaic": {
    "solid": BackwardIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BackwardIconDuoSolidNotdog,
    "solid": BackwardIconSolidNotdog,
  },
  "pixel": {
    "regular": BackwardIconRegularPixel,
  },
  "sharp": {
    "light": BackwardIconLightSharp,
    "regular": BackwardIconRegularSharp,
    "solid": BackwardIconSolidSharp,
    "thin": BackwardIconThinSharp,
  },
  "sharp-duotone": {
    "light": BackwardIconLightSharpDuotone,
    "regular": BackwardIconRegularSharpDuotone,
    "solid": BackwardIconSolidSharpDuotone,
    "thin": BackwardIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BackwardIconDuoRegularSlab,
    "press-duo-regular": BackwardIconPressDuoRegularSlab,
    "press-regular": BackwardIconPressRegularSlab,
    "regular": BackwardIconRegularSlab,
  },
  "thumbprint": {
    "light": BackwardIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BackwardIconDuoSemiboldUtility,
    "fill-semibold": BackwardIconFillSemiboldUtility,
    "semibold": BackwardIconSemiboldUtility,
  },
  "vellum": {
    "solid": BackwardIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BackwardIconSemiboldWhiteboard,
  },
};

export const BackwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
