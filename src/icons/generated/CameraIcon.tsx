import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraIconRegular as CameraIconRegularChisel } from "../static/chisel/c.js";
import { CameraIconLight as CameraIconLightClassic, CameraIconRegular as CameraIconRegularClassic, CameraIconSolid as CameraIconSolidClassic, CameraIconThin as CameraIconThinClassic } from "../static/classic/c.js";
import { CameraIconDefault as CameraIconDefaultDuotone, CameraIconLight as CameraIconLightDuotone, CameraIconRegular as CameraIconRegularDuotone, CameraIconThin as CameraIconThinDuotone } from "../static/duotone/c.js";
import { CameraIconSolid as CameraIconSolidEtch } from "../static/etch/c.js";
import { CameraIconThin as CameraIconThinGraphite } from "../static/graphite/c.js";
import { CameraIconDuoRegular as CameraIconDuoRegularJelly, CameraIconFillRegular as CameraIconFillRegularJelly, CameraIconRegular as CameraIconRegularJelly } from "../static/jelly/c.js";
import { CameraIconSolid as CameraIconSolidMosaic } from "../static/mosaic/c.js";
import { CameraIconDuoSolid as CameraIconDuoSolidNotdog, CameraIconSolid as CameraIconSolidNotdog } from "../static/notdog/c.js";
import { CameraIconRegular as CameraIconRegularPixel } from "../static/pixel/c.js";
import { CameraIconLight as CameraIconLightSharp, CameraIconRegular as CameraIconRegularSharp, CameraIconSolid as CameraIconSolidSharp, CameraIconThin as CameraIconThinSharp } from "../static/sharp/c.js";
import { CameraIconLight as CameraIconLightSharpDuotone, CameraIconRegular as CameraIconRegularSharpDuotone, CameraIconSolid as CameraIconSolidSharpDuotone, CameraIconThin as CameraIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CameraIconDuoRegular as CameraIconDuoRegularSlab, CameraIconPressDuoRegular as CameraIconPressDuoRegularSlab, CameraIconPressRegular as CameraIconPressRegularSlab, CameraIconRegular as CameraIconRegularSlab } from "../static/slab/c.js";
import { CameraIconLight as CameraIconLightThumbprint } from "../static/thumbprint/c.js";
import { CameraIconDuoSemibold as CameraIconDuoSemiboldUtility, CameraIconFillSemibold as CameraIconFillSemiboldUtility, CameraIconSemibold as CameraIconSemiboldUtility } from "../static/utility/c.js";
import { CameraIconSolid as CameraIconSolidVellum } from "../static/vellum/c.js";
import { CameraIconSemibold as CameraIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CameraIconRegularChisel,
  },
  "classic": {
    "light": CameraIconLightClassic,
    "regular": CameraIconRegularClassic,
    "solid": CameraIconSolidClassic,
    "thin": CameraIconThinClassic,
  },
  "duotone": {
    "default": CameraIconDefaultDuotone,
    "light": CameraIconLightDuotone,
    "regular": CameraIconRegularDuotone,
    "thin": CameraIconThinDuotone,
  },
  "etch": {
    "solid": CameraIconSolidEtch,
  },
  "graphite": {
    "thin": CameraIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CameraIconDuoRegularJelly,
    "fill-regular": CameraIconFillRegularJelly,
    "regular": CameraIconRegularJelly,
  },
  "mosaic": {
    "solid": CameraIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CameraIconDuoSolidNotdog,
    "solid": CameraIconSolidNotdog,
  },
  "pixel": {
    "regular": CameraIconRegularPixel,
  },
  "sharp": {
    "light": CameraIconLightSharp,
    "regular": CameraIconRegularSharp,
    "solid": CameraIconSolidSharp,
    "thin": CameraIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraIconLightSharpDuotone,
    "regular": CameraIconRegularSharpDuotone,
    "solid": CameraIconSolidSharpDuotone,
    "thin": CameraIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CameraIconDuoRegularSlab,
    "press-duo-regular": CameraIconPressDuoRegularSlab,
    "press-regular": CameraIconPressRegularSlab,
    "regular": CameraIconRegularSlab,
  },
  "thumbprint": {
    "light": CameraIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CameraIconDuoSemiboldUtility,
    "fill-semibold": CameraIconFillSemiboldUtility,
    "semibold": CameraIconSemiboldUtility,
  },
  "vellum": {
    "solid": CameraIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CameraIconSemiboldWhiteboard,
  },
};

export const CameraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
