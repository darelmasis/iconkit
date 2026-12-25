import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileIconRegular as FaceSmileIconRegularChisel } from "../static/chisel/f.js";
import { FaceSmileIconLight as FaceSmileIconLightClassic, FaceSmileIconRegular as FaceSmileIconRegularClassic, FaceSmileIconSolid as FaceSmileIconSolidClassic, FaceSmileIconThin as FaceSmileIconThinClassic } from "../static/classic/f.js";
import { FaceSmileIconDefault as FaceSmileIconDefaultDuotone, FaceSmileIconLight as FaceSmileIconLightDuotone, FaceSmileIconRegular as FaceSmileIconRegularDuotone, FaceSmileIconThin as FaceSmileIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileIconSolid as FaceSmileIconSolidEtch } from "../static/etch/f.js";
import { FaceSmileIconThin as FaceSmileIconThinGraphite } from "../static/graphite/f.js";
import { FaceSmileIconDuoRegular as FaceSmileIconDuoRegularJelly, FaceSmileIconFillRegular as FaceSmileIconFillRegularJelly, FaceSmileIconRegular as FaceSmileIconRegularJelly } from "../static/jelly/f.js";
import { FaceSmileIconSolid as FaceSmileIconSolidMosaic } from "../static/mosaic/f.js";
import { FaceSmileIconDuoSolid as FaceSmileIconDuoSolidNotdog, FaceSmileIconSolid as FaceSmileIconSolidNotdog } from "../static/notdog/f.js";
import { FaceSmileIconRegular as FaceSmileIconRegularPixel } from "../static/pixel/f.js";
import { FaceSmileIconLight as FaceSmileIconLightSharp, FaceSmileIconRegular as FaceSmileIconRegularSharp, FaceSmileIconSolid as FaceSmileIconSolidSharp, FaceSmileIconThin as FaceSmileIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileIconLight as FaceSmileIconLightSharpDuotone, FaceSmileIconRegular as FaceSmileIconRegularSharpDuotone, FaceSmileIconSolid as FaceSmileIconSolidSharpDuotone, FaceSmileIconThin as FaceSmileIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FaceSmileIconDuoRegular as FaceSmileIconDuoRegularSlab, FaceSmileIconPressDuoRegular as FaceSmileIconPressDuoRegularSlab, FaceSmileIconPressRegular as FaceSmileIconPressRegularSlab, FaceSmileIconRegular as FaceSmileIconRegularSlab } from "../static/slab/f.js";
import { FaceSmileIconLight as FaceSmileIconLightThumbprint } from "../static/thumbprint/f.js";
import { FaceSmileIconDuoSemibold as FaceSmileIconDuoSemiboldUtility, FaceSmileIconFillSemibold as FaceSmileIconFillSemiboldUtility, FaceSmileIconSemibold as FaceSmileIconSemiboldUtility } from "../static/utility/f.js";
import { FaceSmileIconSolid as FaceSmileIconSolidVellum } from "../static/vellum/f.js";
import { FaceSmileIconSemibold as FaceSmileIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FaceSmileIconRegularChisel,
  },
  "classic": {
    "light": FaceSmileIconLightClassic,
    "regular": FaceSmileIconRegularClassic,
    "solid": FaceSmileIconSolidClassic,
    "thin": FaceSmileIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileIconDefaultDuotone,
    "light": FaceSmileIconLightDuotone,
    "regular": FaceSmileIconRegularDuotone,
    "thin": FaceSmileIconThinDuotone,
  },
  "etch": {
    "solid": FaceSmileIconSolidEtch,
  },
  "graphite": {
    "thin": FaceSmileIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FaceSmileIconDuoRegularJelly,
    "fill-regular": FaceSmileIconFillRegularJelly,
    "regular": FaceSmileIconRegularJelly,
  },
  "mosaic": {
    "solid": FaceSmileIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FaceSmileIconDuoSolidNotdog,
    "solid": FaceSmileIconSolidNotdog,
  },
  "pixel": {
    "regular": FaceSmileIconRegularPixel,
  },
  "sharp": {
    "light": FaceSmileIconLightSharp,
    "regular": FaceSmileIconRegularSharp,
    "solid": FaceSmileIconSolidSharp,
    "thin": FaceSmileIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileIconLightSharpDuotone,
    "regular": FaceSmileIconRegularSharpDuotone,
    "solid": FaceSmileIconSolidSharpDuotone,
    "thin": FaceSmileIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FaceSmileIconDuoRegularSlab,
    "press-duo-regular": FaceSmileIconPressDuoRegularSlab,
    "press-regular": FaceSmileIconPressRegularSlab,
    "regular": FaceSmileIconRegularSlab,
  },
  "thumbprint": {
    "light": FaceSmileIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FaceSmileIconDuoSemiboldUtility,
    "fill-semibold": FaceSmileIconFillSemiboldUtility,
    "semibold": FaceSmileIconSemiboldUtility,
  },
  "vellum": {
    "solid": FaceSmileIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FaceSmileIconSemiboldWhiteboard,
  },
};

export const FaceSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
