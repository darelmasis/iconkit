import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadphonesIconRegular as HeadphonesIconRegularChisel } from "../static/chisel/h.js";
import { HeadphonesIconLight as HeadphonesIconLightClassic, HeadphonesIconRegular as HeadphonesIconRegularClassic, HeadphonesIconSolid as HeadphonesIconSolidClassic, HeadphonesIconThin as HeadphonesIconThinClassic } from "../static/classic/h.js";
import { HeadphonesIconDefault as HeadphonesIconDefaultDuotone, HeadphonesIconLight as HeadphonesIconLightDuotone, HeadphonesIconRegular as HeadphonesIconRegularDuotone, HeadphonesIconThin as HeadphonesIconThinDuotone } from "../static/duotone/h.js";
import { HeadphonesIconSolid as HeadphonesIconSolidEtch } from "../static/etch/h.js";
import { HeadphonesIconThin as HeadphonesIconThinGraphite } from "../static/graphite/h.js";
import { HeadphonesIconDuoRegular as HeadphonesIconDuoRegularJelly, HeadphonesIconFillRegular as HeadphonesIconFillRegularJelly, HeadphonesIconRegular as HeadphonesIconRegularJelly } from "../static/jelly/h.js";
import { HeadphonesIconSolid as HeadphonesIconSolidMosaic } from "../static/mosaic/h.js";
import { HeadphonesIconDuoSolid as HeadphonesIconDuoSolidNotdog, HeadphonesIconSolid as HeadphonesIconSolidNotdog } from "../static/notdog/h.js";
import { HeadphonesIconRegular as HeadphonesIconRegularPixel } from "../static/pixel/h.js";
import { HeadphonesIconLight as HeadphonesIconLightSharp, HeadphonesIconRegular as HeadphonesIconRegularSharp, HeadphonesIconSolid as HeadphonesIconSolidSharp, HeadphonesIconThin as HeadphonesIconThinSharp } from "../static/sharp/h.js";
import { HeadphonesIconLight as HeadphonesIconLightSharpDuotone, HeadphonesIconRegular as HeadphonesIconRegularSharpDuotone, HeadphonesIconSolid as HeadphonesIconSolidSharpDuotone, HeadphonesIconThin as HeadphonesIconThinSharpDuotone } from "../static/sharp-duotone/h.js";
import { HeadphonesIconDuoRegular as HeadphonesIconDuoRegularSlab, HeadphonesIconPressDuoRegular as HeadphonesIconPressDuoRegularSlab, HeadphonesIconPressRegular as HeadphonesIconPressRegularSlab, HeadphonesIconRegular as HeadphonesIconRegularSlab } from "../static/slab/h.js";
import { HeadphonesIconLight as HeadphonesIconLightThumbprint } from "../static/thumbprint/h.js";
import { HeadphonesIconDuoSemibold as HeadphonesIconDuoSemiboldUtility, HeadphonesIconFillSemibold as HeadphonesIconFillSemiboldUtility, HeadphonesIconSemibold as HeadphonesIconSemiboldUtility } from "../static/utility/h.js";
import { HeadphonesIconSolid as HeadphonesIconSolidVellum } from "../static/vellum/h.js";
import { HeadphonesIconSemibold as HeadphonesIconSemiboldWhiteboard } from "../static/whiteboard/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": HeadphonesIconRegularChisel,
  },
  "classic": {
    "light": HeadphonesIconLightClassic,
    "regular": HeadphonesIconRegularClassic,
    "solid": HeadphonesIconSolidClassic,
    "thin": HeadphonesIconThinClassic,
  },
  "duotone": {
    "default": HeadphonesIconDefaultDuotone,
    "light": HeadphonesIconLightDuotone,
    "regular": HeadphonesIconRegularDuotone,
    "thin": HeadphonesIconThinDuotone,
  },
  "etch": {
    "solid": HeadphonesIconSolidEtch,
  },
  "graphite": {
    "thin": HeadphonesIconThinGraphite,
  },
  "jelly": {
    "duo-regular": HeadphonesIconDuoRegularJelly,
    "fill-regular": HeadphonesIconFillRegularJelly,
    "regular": HeadphonesIconRegularJelly,
  },
  "mosaic": {
    "solid": HeadphonesIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": HeadphonesIconDuoSolidNotdog,
    "solid": HeadphonesIconSolidNotdog,
  },
  "pixel": {
    "regular": HeadphonesIconRegularPixel,
  },
  "sharp": {
    "light": HeadphonesIconLightSharp,
    "regular": HeadphonesIconRegularSharp,
    "solid": HeadphonesIconSolidSharp,
    "thin": HeadphonesIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadphonesIconLightSharpDuotone,
    "regular": HeadphonesIconRegularSharpDuotone,
    "solid": HeadphonesIconSolidSharpDuotone,
    "thin": HeadphonesIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": HeadphonesIconDuoRegularSlab,
    "press-duo-regular": HeadphonesIconPressDuoRegularSlab,
    "press-regular": HeadphonesIconPressRegularSlab,
    "regular": HeadphonesIconRegularSlab,
  },
  "thumbprint": {
    "light": HeadphonesIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": HeadphonesIconDuoSemiboldUtility,
    "fill-semibold": HeadphonesIconFillSemiboldUtility,
    "semibold": HeadphonesIconSemiboldUtility,
  },
  "vellum": {
    "solid": HeadphonesIconSolidVellum,
  },
  "whiteboard": {
    "semibold": HeadphonesIconSemiboldWhiteboard,
  },
};

export const HeadphonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
