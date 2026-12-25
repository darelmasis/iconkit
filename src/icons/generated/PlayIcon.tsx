import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlayIconRegular as PlayIconRegularChisel } from "../static/chisel/p.js";
import { PlayIconLight as PlayIconLightClassic, PlayIconRegular as PlayIconRegularClassic, PlayIconSolid as PlayIconSolidClassic, PlayIconThin as PlayIconThinClassic } from "../static/classic/p.js";
import { PlayIconLight as PlayIconLightDuotone, PlayIconRegular as PlayIconRegularDuotone, PlayIconThin as PlayIconThinDuotone } from "../static/duotone/p.js";
import { PlayIconSolid as PlayIconSolidEtch } from "../static/etch/p.js";
import { PlayIconThin as PlayIconThinGraphite } from "../static/graphite/p.js";
import { PlayIconDuoRegular as PlayIconDuoRegularJelly, PlayIconFillRegular as PlayIconFillRegularJelly, PlayIconRegular as PlayIconRegularJelly } from "../static/jelly/p.js";
import { PlayIconSolid as PlayIconSolidMosaic } from "../static/mosaic/p.js";
import { PlayIconDuoSolid as PlayIconDuoSolidNotdog, PlayIconSolid as PlayIconSolidNotdog } from "../static/notdog/p.js";
import { PlayIconRegular as PlayIconRegularPixel } from "../static/pixel/p.js";
import { PlayIconLight as PlayIconLightSharp, PlayIconRegular as PlayIconRegularSharp, PlayIconSolid as PlayIconSolidSharp, PlayIconThin as PlayIconThinSharp } from "../static/sharp/p.js";
import { PlayIconLight as PlayIconLightSharpDuotone, PlayIconRegular as PlayIconRegularSharpDuotone, PlayIconThin as PlayIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PlayIconDuoRegular as PlayIconDuoRegularSlab, PlayIconPressDuoRegular as PlayIconPressDuoRegularSlab, PlayIconPressRegular as PlayIconPressRegularSlab, PlayIconRegular as PlayIconRegularSlab } from "../static/slab/p.js";
import { PlayIconLight as PlayIconLightThumbprint } from "../static/thumbprint/p.js";
import { PlayIconDuoSemibold as PlayIconDuoSemiboldUtility, PlayIconFillSemibold as PlayIconFillSemiboldUtility, PlayIconSemibold as PlayIconSemiboldUtility } from "../static/utility/p.js";
import { PlayIconSolid as PlayIconSolidVellum } from "../static/vellum/p.js";
import { PlayIconSemibold as PlayIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PlayIconRegularChisel,
  },
  "classic": {
    "light": PlayIconLightClassic,
    "regular": PlayIconRegularClassic,
    "solid": PlayIconSolidClassic,
    "thin": PlayIconThinClassic,
  },
  "duotone": {
    "light": PlayIconLightDuotone,
    "regular": PlayIconRegularDuotone,
    "thin": PlayIconThinDuotone,
  },
  "etch": {
    "solid": PlayIconSolidEtch,
  },
  "graphite": {
    "thin": PlayIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PlayIconDuoRegularJelly,
    "fill-regular": PlayIconFillRegularJelly,
    "regular": PlayIconRegularJelly,
  },
  "mosaic": {
    "solid": PlayIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PlayIconDuoSolidNotdog,
    "solid": PlayIconSolidNotdog,
  },
  "pixel": {
    "regular": PlayIconRegularPixel,
  },
  "sharp": {
    "light": PlayIconLightSharp,
    "regular": PlayIconRegularSharp,
    "solid": PlayIconSolidSharp,
    "thin": PlayIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlayIconLightSharpDuotone,
    "regular": PlayIconRegularSharpDuotone,
    "thin": PlayIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PlayIconDuoRegularSlab,
    "press-duo-regular": PlayIconPressDuoRegularSlab,
    "press-regular": PlayIconPressRegularSlab,
    "regular": PlayIconRegularSlab,
  },
  "thumbprint": {
    "light": PlayIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PlayIconDuoSemiboldUtility,
    "fill-semibold": PlayIconFillSemiboldUtility,
    "semibold": PlayIconSemiboldUtility,
  },
  "vellum": {
    "solid": PlayIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PlayIconSemiboldWhiteboard,
  },
};

export const PlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
