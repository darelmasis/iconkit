import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SlidersIconRegular as SlidersIconRegularChisel } from "../static/chisel/s.js";
import { SlidersIconLight as SlidersIconLightClassic, SlidersIconRegular as SlidersIconRegularClassic, SlidersIconSolid as SlidersIconSolidClassic, SlidersIconThin as SlidersIconThinClassic } from "../static/classic/s.js";
import { SlidersIconDefault as SlidersIconDefaultDuotone, SlidersIconLight as SlidersIconLightDuotone, SlidersIconRegular as SlidersIconRegularDuotone, SlidersIconThin as SlidersIconThinDuotone } from "../static/duotone/s.js";
import { SlidersIconSolid as SlidersIconSolidEtch } from "../static/etch/s.js";
import { SlidersIconThin as SlidersIconThinGraphite } from "../static/graphite/s.js";
import { SlidersIconDuoRegular as SlidersIconDuoRegularJelly, SlidersIconFillRegular as SlidersIconFillRegularJelly, SlidersIconRegular as SlidersIconRegularJelly } from "../static/jelly/s.js";
import { SlidersIconSolid as SlidersIconSolidMosaic } from "../static/mosaic/s.js";
import { SlidersIconDuoSolid as SlidersIconDuoSolidNotdog, SlidersIconSolid as SlidersIconSolidNotdog } from "../static/notdog/s.js";
import { SlidersIconRegular as SlidersIconRegularPixel } from "../static/pixel/s.js";
import { SlidersIconLight as SlidersIconLightSharp, SlidersIconRegular as SlidersIconRegularSharp, SlidersIconSolid as SlidersIconSolidSharp, SlidersIconThin as SlidersIconThinSharp } from "../static/sharp/s.js";
import { SlidersIconLight as SlidersIconLightSharpDuotone, SlidersIconRegular as SlidersIconRegularSharpDuotone, SlidersIconSolid as SlidersIconSolidSharpDuotone, SlidersIconThin as SlidersIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SlidersIconDuoRegular as SlidersIconDuoRegularSlab, SlidersIconPressDuoRegular as SlidersIconPressDuoRegularSlab, SlidersIconPressRegular as SlidersIconPressRegularSlab, SlidersIconRegular as SlidersIconRegularSlab } from "../static/slab/s.js";
import { SlidersIconLight as SlidersIconLightThumbprint } from "../static/thumbprint/s.js";
import { SlidersIconDuoSemibold as SlidersIconDuoSemiboldUtility, SlidersIconFillSemibold as SlidersIconFillSemiboldUtility, SlidersIconSemibold as SlidersIconSemiboldUtility } from "../static/utility/s.js";
import { SlidersIconSolid as SlidersIconSolidVellum } from "../static/vellum/s.js";
import { SlidersIconSemibold as SlidersIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": SlidersIconRegularChisel,
  },
  "classic": {
    "light": SlidersIconLightClassic,
    "regular": SlidersIconRegularClassic,
    "solid": SlidersIconSolidClassic,
    "thin": SlidersIconThinClassic,
  },
  "duotone": {
    "default": SlidersIconDefaultDuotone,
    "light": SlidersIconLightDuotone,
    "regular": SlidersIconRegularDuotone,
    "thin": SlidersIconThinDuotone,
  },
  "etch": {
    "solid": SlidersIconSolidEtch,
  },
  "graphite": {
    "thin": SlidersIconThinGraphite,
  },
  "jelly": {
    "duo-regular": SlidersIconDuoRegularJelly,
    "fill-regular": SlidersIconFillRegularJelly,
    "regular": SlidersIconRegularJelly,
  },
  "mosaic": {
    "solid": SlidersIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": SlidersIconDuoSolidNotdog,
    "solid": SlidersIconSolidNotdog,
  },
  "pixel": {
    "regular": SlidersIconRegularPixel,
  },
  "sharp": {
    "light": SlidersIconLightSharp,
    "regular": SlidersIconRegularSharp,
    "solid": SlidersIconSolidSharp,
    "thin": SlidersIconThinSharp,
  },
  "sharp-duotone": {
    "light": SlidersIconLightSharpDuotone,
    "regular": SlidersIconRegularSharpDuotone,
    "solid": SlidersIconSolidSharpDuotone,
    "thin": SlidersIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SlidersIconDuoRegularSlab,
    "press-duo-regular": SlidersIconPressDuoRegularSlab,
    "press-regular": SlidersIconPressRegularSlab,
    "regular": SlidersIconRegularSlab,
  },
  "thumbprint": {
    "light": SlidersIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": SlidersIconDuoSemiboldUtility,
    "fill-semibold": SlidersIconFillSemiboldUtility,
    "semibold": SlidersIconSemiboldUtility,
  },
  "vellum": {
    "solid": SlidersIconSolidVellum,
  },
  "whiteboard": {
    "semibold": SlidersIconSemiboldWhiteboard,
  },
};

export const SlidersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
