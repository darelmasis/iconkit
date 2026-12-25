import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LandmarkIconRegular as LandmarkIconRegularChisel } from "../static/chisel/l.js";
import { LandmarkIconLight as LandmarkIconLightClassic, LandmarkIconRegular as LandmarkIconRegularClassic, LandmarkIconSolid as LandmarkIconSolidClassic, LandmarkIconThin as LandmarkIconThinClassic } from "../static/classic/l.js";
import { LandmarkIconDefault as LandmarkIconDefaultDuotone, LandmarkIconLight as LandmarkIconLightDuotone, LandmarkIconRegular as LandmarkIconRegularDuotone, LandmarkIconThin as LandmarkIconThinDuotone } from "../static/duotone/l.js";
import { LandmarkIconSolid as LandmarkIconSolidEtch } from "../static/etch/l.js";
import { LandmarkIconThin as LandmarkIconThinGraphite } from "../static/graphite/l.js";
import { LandmarkIconDuoRegular as LandmarkIconDuoRegularJelly, LandmarkIconFillRegular as LandmarkIconFillRegularJelly, LandmarkIconRegular as LandmarkIconRegularJelly } from "../static/jelly/l.js";
import { LandmarkIconSolid as LandmarkIconSolidMosaic } from "../static/mosaic/l.js";
import { LandmarkIconDuoSolid as LandmarkIconDuoSolidNotdog, LandmarkIconSolid as LandmarkIconSolidNotdog } from "../static/notdog/l.js";
import { LandmarkIconRegular as LandmarkIconRegularPixel } from "../static/pixel/l.js";
import { LandmarkIconLight as LandmarkIconLightSharp, LandmarkIconRegular as LandmarkIconRegularSharp, LandmarkIconSolid as LandmarkIconSolidSharp, LandmarkIconThin as LandmarkIconThinSharp } from "../static/sharp/l.js";
import { LandmarkIconLight as LandmarkIconLightSharpDuotone, LandmarkIconRegular as LandmarkIconRegularSharpDuotone, LandmarkIconSolid as LandmarkIconSolidSharpDuotone, LandmarkIconThin as LandmarkIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LandmarkIconDuoRegular as LandmarkIconDuoRegularSlab, LandmarkIconPressDuoRegular as LandmarkIconPressDuoRegularSlab, LandmarkIconPressRegular as LandmarkIconPressRegularSlab, LandmarkIconRegular as LandmarkIconRegularSlab } from "../static/slab/l.js";
import { LandmarkIconLight as LandmarkIconLightThumbprint } from "../static/thumbprint/l.js";
import { LandmarkIconDuoSemibold as LandmarkIconDuoSemiboldUtility, LandmarkIconFillSemibold as LandmarkIconFillSemiboldUtility, LandmarkIconSemibold as LandmarkIconSemiboldUtility } from "../static/utility/l.js";
import { LandmarkIconSolid as LandmarkIconSolidVellum } from "../static/vellum/l.js";
import { LandmarkIconSemibold as LandmarkIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": LandmarkIconRegularChisel,
  },
  "classic": {
    "light": LandmarkIconLightClassic,
    "regular": LandmarkIconRegularClassic,
    "solid": LandmarkIconSolidClassic,
    "thin": LandmarkIconThinClassic,
  },
  "duotone": {
    "default": LandmarkIconDefaultDuotone,
    "light": LandmarkIconLightDuotone,
    "regular": LandmarkIconRegularDuotone,
    "thin": LandmarkIconThinDuotone,
  },
  "etch": {
    "solid": LandmarkIconSolidEtch,
  },
  "graphite": {
    "thin": LandmarkIconThinGraphite,
  },
  "jelly": {
    "duo-regular": LandmarkIconDuoRegularJelly,
    "fill-regular": LandmarkIconFillRegularJelly,
    "regular": LandmarkIconRegularJelly,
  },
  "mosaic": {
    "solid": LandmarkIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": LandmarkIconDuoSolidNotdog,
    "solid": LandmarkIconSolidNotdog,
  },
  "pixel": {
    "regular": LandmarkIconRegularPixel,
  },
  "sharp": {
    "light": LandmarkIconLightSharp,
    "regular": LandmarkIconRegularSharp,
    "solid": LandmarkIconSolidSharp,
    "thin": LandmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": LandmarkIconLightSharpDuotone,
    "regular": LandmarkIconRegularSharpDuotone,
    "solid": LandmarkIconSolidSharpDuotone,
    "thin": LandmarkIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": LandmarkIconDuoRegularSlab,
    "press-duo-regular": LandmarkIconPressDuoRegularSlab,
    "press-regular": LandmarkIconPressRegularSlab,
    "regular": LandmarkIconRegularSlab,
  },
  "thumbprint": {
    "light": LandmarkIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": LandmarkIconDuoSemiboldUtility,
    "fill-semibold": LandmarkIconFillSemiboldUtility,
    "semibold": LandmarkIconSemiboldUtility,
  },
  "vellum": {
    "solid": LandmarkIconSolidVellum,
  },
  "whiteboard": {
    "semibold": LandmarkIconSemiboldWhiteboard,
  },
};

export const LandmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
