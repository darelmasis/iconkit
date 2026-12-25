import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VideoIconRegular as VideoIconRegularChisel } from "../static/chisel/v.js";
import { VideoIconLight as VideoIconLightClassic, VideoIconRegular as VideoIconRegularClassic, VideoIconSolid as VideoIconSolidClassic, VideoIconThin as VideoIconThinClassic } from "../static/classic/v.js";
import { VideoIconDefault as VideoIconDefaultDuotone, VideoIconLight as VideoIconLightDuotone, VideoIconRegular as VideoIconRegularDuotone, VideoIconThin as VideoIconThinDuotone } from "../static/duotone/v.js";
import { VideoIconSolid as VideoIconSolidEtch } from "../static/etch/v.js";
import { VideoIconThin as VideoIconThinGraphite } from "../static/graphite/v.js";
import { VideoIconDuoRegular as VideoIconDuoRegularJelly, VideoIconFillRegular as VideoIconFillRegularJelly, VideoIconRegular as VideoIconRegularJelly } from "../static/jelly/v.js";
import { VideoIconSolid as VideoIconSolidMosaic } from "../static/mosaic/v.js";
import { VideoIconDuoSolid as VideoIconDuoSolidNotdog, VideoIconSolid as VideoIconSolidNotdog } from "../static/notdog/v.js";
import { VideoIconRegular as VideoIconRegularPixel } from "../static/pixel/v.js";
import { VideoIconLight as VideoIconLightSharp, VideoIconRegular as VideoIconRegularSharp, VideoIconSolid as VideoIconSolidSharp, VideoIconThin as VideoIconThinSharp } from "../static/sharp/v.js";
import { VideoIconLight as VideoIconLightSharpDuotone, VideoIconRegular as VideoIconRegularSharpDuotone, VideoIconSolid as VideoIconSolidSharpDuotone, VideoIconThin as VideoIconThinSharpDuotone } from "../static/sharp-duotone/v.js";
import { VideoIconDuoRegular as VideoIconDuoRegularSlab, VideoIconPressDuoRegular as VideoIconPressDuoRegularSlab, VideoIconPressRegular as VideoIconPressRegularSlab, VideoIconRegular as VideoIconRegularSlab } from "../static/slab/v.js";
import { VideoIconLight as VideoIconLightThumbprint } from "../static/thumbprint/v.js";
import { VideoIconDuoSemibold as VideoIconDuoSemiboldUtility, VideoIconFillSemibold as VideoIconFillSemiboldUtility, VideoIconSemibold as VideoIconSemiboldUtility } from "../static/utility/v.js";
import { VideoIconSolid as VideoIconSolidVellum } from "../static/vellum/v.js";
import { VideoIconSemibold as VideoIconSemiboldWhiteboard } from "../static/whiteboard/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": VideoIconRegularChisel,
  },
  "classic": {
    "light": VideoIconLightClassic,
    "regular": VideoIconRegularClassic,
    "solid": VideoIconSolidClassic,
    "thin": VideoIconThinClassic,
  },
  "duotone": {
    "default": VideoIconDefaultDuotone,
    "light": VideoIconLightDuotone,
    "regular": VideoIconRegularDuotone,
    "thin": VideoIconThinDuotone,
  },
  "etch": {
    "solid": VideoIconSolidEtch,
  },
  "graphite": {
    "thin": VideoIconThinGraphite,
  },
  "jelly": {
    "duo-regular": VideoIconDuoRegularJelly,
    "fill-regular": VideoIconFillRegularJelly,
    "regular": VideoIconRegularJelly,
  },
  "mosaic": {
    "solid": VideoIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": VideoIconDuoSolidNotdog,
    "solid": VideoIconSolidNotdog,
  },
  "pixel": {
    "regular": VideoIconRegularPixel,
  },
  "sharp": {
    "light": VideoIconLightSharp,
    "regular": VideoIconRegularSharp,
    "solid": VideoIconSolidSharp,
    "thin": VideoIconThinSharp,
  },
  "sharp-duotone": {
    "light": VideoIconLightSharpDuotone,
    "regular": VideoIconRegularSharpDuotone,
    "solid": VideoIconSolidSharpDuotone,
    "thin": VideoIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": VideoIconDuoRegularSlab,
    "press-duo-regular": VideoIconPressDuoRegularSlab,
    "press-regular": VideoIconPressRegularSlab,
    "regular": VideoIconRegularSlab,
  },
  "thumbprint": {
    "light": VideoIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": VideoIconDuoSemiboldUtility,
    "fill-semibold": VideoIconFillSemiboldUtility,
    "semibold": VideoIconSemiboldUtility,
  },
  "vellum": {
    "solid": VideoIconSolidVellum,
  },
  "whiteboard": {
    "semibold": VideoIconSemiboldWhiteboard,
  },
};

export const VideoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
