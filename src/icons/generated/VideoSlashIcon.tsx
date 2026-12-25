import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VideoSlashIconRegular as VideoSlashIconRegularChisel } from "../static/chisel/v.js";
import { VideoSlashIconLight as VideoSlashIconLightClassic, VideoSlashIconRegular as VideoSlashIconRegularClassic, VideoSlashIconSolid as VideoSlashIconSolidClassic, VideoSlashIconThin as VideoSlashIconThinClassic } from "../static/classic/v.js";
import { VideoSlashIconDefault as VideoSlashIconDefaultDuotone, VideoSlashIconLight as VideoSlashIconLightDuotone, VideoSlashIconRegular as VideoSlashIconRegularDuotone, VideoSlashIconThin as VideoSlashIconThinDuotone } from "../static/duotone/v.js";
import { VideoSlashIconSolid as VideoSlashIconSolidEtch } from "../static/etch/v.js";
import { VideoSlashIconThin as VideoSlashIconThinGraphite } from "../static/graphite/v.js";
import { VideoSlashIconDuoRegular as VideoSlashIconDuoRegularJelly, VideoSlashIconFillRegular as VideoSlashIconFillRegularJelly, VideoSlashIconRegular as VideoSlashIconRegularJelly } from "../static/jelly/v.js";
import { VideoSlashIconSolid as VideoSlashIconSolidMosaic } from "../static/mosaic/v.js";
import { VideoSlashIconDuoSolid as VideoSlashIconDuoSolidNotdog, VideoSlashIconSolid as VideoSlashIconSolidNotdog } from "../static/notdog/v.js";
import { VideoSlashIconRegular as VideoSlashIconRegularPixel } from "../static/pixel/v.js";
import { VideoSlashIconLight as VideoSlashIconLightSharp, VideoSlashIconRegular as VideoSlashIconRegularSharp, VideoSlashIconSolid as VideoSlashIconSolidSharp, VideoSlashIconThin as VideoSlashIconThinSharp } from "../static/sharp/v.js";
import { VideoSlashIconLight as VideoSlashIconLightSharpDuotone, VideoSlashIconRegular as VideoSlashIconRegularSharpDuotone, VideoSlashIconSolid as VideoSlashIconSolidSharpDuotone, VideoSlashIconThin as VideoSlashIconThinSharpDuotone } from "../static/sharp-duotone/v.js";
import { VideoSlashIconDuoRegular as VideoSlashIconDuoRegularSlab, VideoSlashIconPressDuoRegular as VideoSlashIconPressDuoRegularSlab, VideoSlashIconPressRegular as VideoSlashIconPressRegularSlab, VideoSlashIconRegular as VideoSlashIconRegularSlab } from "../static/slab/v.js";
import { VideoSlashIconLight as VideoSlashIconLightThumbprint } from "../static/thumbprint/v.js";
import { VideoSlashIconDuoSemibold as VideoSlashIconDuoSemiboldUtility, VideoSlashIconFillSemibold as VideoSlashIconFillSemiboldUtility, VideoSlashIconSemibold as VideoSlashIconSemiboldUtility } from "../static/utility/v.js";
import { VideoSlashIconSolid as VideoSlashIconSolidVellum } from "../static/vellum/v.js";
import { VideoSlashIconSemibold as VideoSlashIconSemiboldWhiteboard } from "../static/whiteboard/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": VideoSlashIconRegularChisel,
  },
  "classic": {
    "light": VideoSlashIconLightClassic,
    "regular": VideoSlashIconRegularClassic,
    "solid": VideoSlashIconSolidClassic,
    "thin": VideoSlashIconThinClassic,
  },
  "duotone": {
    "default": VideoSlashIconDefaultDuotone,
    "light": VideoSlashIconLightDuotone,
    "regular": VideoSlashIconRegularDuotone,
    "thin": VideoSlashIconThinDuotone,
  },
  "etch": {
    "solid": VideoSlashIconSolidEtch,
  },
  "graphite": {
    "thin": VideoSlashIconThinGraphite,
  },
  "jelly": {
    "duo-regular": VideoSlashIconDuoRegularJelly,
    "fill-regular": VideoSlashIconFillRegularJelly,
    "regular": VideoSlashIconRegularJelly,
  },
  "mosaic": {
    "solid": VideoSlashIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": VideoSlashIconDuoSolidNotdog,
    "solid": VideoSlashIconSolidNotdog,
  },
  "pixel": {
    "regular": VideoSlashIconRegularPixel,
  },
  "sharp": {
    "light": VideoSlashIconLightSharp,
    "regular": VideoSlashIconRegularSharp,
    "solid": VideoSlashIconSolidSharp,
    "thin": VideoSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": VideoSlashIconLightSharpDuotone,
    "regular": VideoSlashIconRegularSharpDuotone,
    "solid": VideoSlashIconSolidSharpDuotone,
    "thin": VideoSlashIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": VideoSlashIconDuoRegularSlab,
    "press-duo-regular": VideoSlashIconPressDuoRegularSlab,
    "press-regular": VideoSlashIconPressRegularSlab,
    "regular": VideoSlashIconRegularSlab,
  },
  "thumbprint": {
    "light": VideoSlashIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": VideoSlashIconDuoSemiboldUtility,
    "fill-semibold": VideoSlashIconFillSemiboldUtility,
    "semibold": VideoSlashIconSemiboldUtility,
  },
  "vellum": {
    "solid": VideoSlashIconSolidVellum,
  },
  "whiteboard": {
    "semibold": VideoSlashIconSemiboldWhiteboard,
  },
};

export const VideoSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
