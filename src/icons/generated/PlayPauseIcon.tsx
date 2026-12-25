import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlayPauseIconRegular as PlayPauseIconRegularChisel } from "../static/chisel/p.js";
import { PlayPauseIconLight as PlayPauseIconLightClassic, PlayPauseIconRegular as PlayPauseIconRegularClassic, PlayPauseIconSolid as PlayPauseIconSolidClassic, PlayPauseIconThin as PlayPauseIconThinClassic } from "../static/classic/p.js";
import { PlayPauseIconDefault as PlayPauseIconDefaultDuotone, PlayPauseIconLight as PlayPauseIconLightDuotone, PlayPauseIconRegular as PlayPauseIconRegularDuotone, PlayPauseIconThin as PlayPauseIconThinDuotone } from "../static/duotone/p.js";
import { PlayPauseIconSolid as PlayPauseIconSolidEtch } from "../static/etch/p.js";
import { PlayPauseIconThin as PlayPauseIconThinGraphite } from "../static/graphite/p.js";
import { PlayPauseIconDuoRegular as PlayPauseIconDuoRegularJelly, PlayPauseIconFillRegular as PlayPauseIconFillRegularJelly, PlayPauseIconRegular as PlayPauseIconRegularJelly } from "../static/jelly/p.js";
import { PlayPauseIconSolid as PlayPauseIconSolidMosaic } from "../static/mosaic/p.js";
import { PlayPauseIconDuoSolid as PlayPauseIconDuoSolidNotdog, PlayPauseIconSolid as PlayPauseIconSolidNotdog } from "../static/notdog/p.js";
import { PlayPauseIconRegular as PlayPauseIconRegularPixel } from "../static/pixel/p.js";
import { PlayPauseIconLight as PlayPauseIconLightSharp, PlayPauseIconRegular as PlayPauseIconRegularSharp, PlayPauseIconSolid as PlayPauseIconSolidSharp, PlayPauseIconThin as PlayPauseIconThinSharp } from "../static/sharp/p.js";
import { PlayPauseIconLight as PlayPauseIconLightSharpDuotone, PlayPauseIconRegular as PlayPauseIconRegularSharpDuotone, PlayPauseIconSolid as PlayPauseIconSolidSharpDuotone, PlayPauseIconThin as PlayPauseIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PlayPauseIconDuoRegular as PlayPauseIconDuoRegularSlab, PlayPauseIconPressDuoRegular as PlayPauseIconPressDuoRegularSlab, PlayPauseIconPressRegular as PlayPauseIconPressRegularSlab, PlayPauseIconRegular as PlayPauseIconRegularSlab } from "../static/slab/p.js";
import { PlayPauseIconLight as PlayPauseIconLightThumbprint } from "../static/thumbprint/p.js";
import { PlayPauseIconDuoSemibold as PlayPauseIconDuoSemiboldUtility, PlayPauseIconFillSemibold as PlayPauseIconFillSemiboldUtility, PlayPauseIconSemibold as PlayPauseIconSemiboldUtility } from "../static/utility/p.js";
import { PlayPauseIconSolid as PlayPauseIconSolidVellum } from "../static/vellum/p.js";
import { PlayPauseIconSemibold as PlayPauseIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PlayPauseIconRegularChisel,
  },
  "classic": {
    "light": PlayPauseIconLightClassic,
    "regular": PlayPauseIconRegularClassic,
    "solid": PlayPauseIconSolidClassic,
    "thin": PlayPauseIconThinClassic,
  },
  "duotone": {
    "default": PlayPauseIconDefaultDuotone,
    "light": PlayPauseIconLightDuotone,
    "regular": PlayPauseIconRegularDuotone,
    "thin": PlayPauseIconThinDuotone,
  },
  "etch": {
    "solid": PlayPauseIconSolidEtch,
  },
  "graphite": {
    "thin": PlayPauseIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PlayPauseIconDuoRegularJelly,
    "fill-regular": PlayPauseIconFillRegularJelly,
    "regular": PlayPauseIconRegularJelly,
  },
  "mosaic": {
    "solid": PlayPauseIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PlayPauseIconDuoSolidNotdog,
    "solid": PlayPauseIconSolidNotdog,
  },
  "pixel": {
    "regular": PlayPauseIconRegularPixel,
  },
  "sharp": {
    "light": PlayPauseIconLightSharp,
    "regular": PlayPauseIconRegularSharp,
    "solid": PlayPauseIconSolidSharp,
    "thin": PlayPauseIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlayPauseIconLightSharpDuotone,
    "regular": PlayPauseIconRegularSharpDuotone,
    "solid": PlayPauseIconSolidSharpDuotone,
    "thin": PlayPauseIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PlayPauseIconDuoRegularSlab,
    "press-duo-regular": PlayPauseIconPressDuoRegularSlab,
    "press-regular": PlayPauseIconPressRegularSlab,
    "regular": PlayPauseIconRegularSlab,
  },
  "thumbprint": {
    "light": PlayPauseIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PlayPauseIconDuoSemiboldUtility,
    "fill-semibold": PlayPauseIconFillSemiboldUtility,
    "semibold": PlayPauseIconSemiboldUtility,
  },
  "vellum": {
    "solid": PlayPauseIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PlayPauseIconSemiboldWhiteboard,
  },
};

export const PlayPauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
