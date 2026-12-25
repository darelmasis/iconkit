import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SuitcaseIconRegular as SuitcaseIconRegularChisel } from "../static/chisel/s.js";
import { SuitcaseIconLight as SuitcaseIconLightClassic, SuitcaseIconRegular as SuitcaseIconRegularClassic, SuitcaseIconSolid as SuitcaseIconSolidClassic, SuitcaseIconThin as SuitcaseIconThinClassic } from "../static/classic/s.js";
import { SuitcaseIconDefault as SuitcaseIconDefaultDuotone, SuitcaseIconLight as SuitcaseIconLightDuotone, SuitcaseIconRegular as SuitcaseIconRegularDuotone, SuitcaseIconThin as SuitcaseIconThinDuotone } from "../static/duotone/s.js";
import { SuitcaseIconSolid as SuitcaseIconSolidEtch } from "../static/etch/s.js";
import { SuitcaseIconThin as SuitcaseIconThinGraphite } from "../static/graphite/s.js";
import { SuitcaseIconDuoRegular as SuitcaseIconDuoRegularJelly, SuitcaseIconFillRegular as SuitcaseIconFillRegularJelly, SuitcaseIconRegular as SuitcaseIconRegularJelly } from "../static/jelly/s.js";
import { SuitcaseIconSolid as SuitcaseIconSolidMosaic } from "../static/mosaic/s.js";
import { SuitcaseIconDuoSolid as SuitcaseIconDuoSolidNotdog, SuitcaseIconSolid as SuitcaseIconSolidNotdog } from "../static/notdog/s.js";
import { SuitcaseIconRegular as SuitcaseIconRegularPixel } from "../static/pixel/s.js";
import { SuitcaseIconLight as SuitcaseIconLightSharp, SuitcaseIconRegular as SuitcaseIconRegularSharp, SuitcaseIconSolid as SuitcaseIconSolidSharp, SuitcaseIconThin as SuitcaseIconThinSharp } from "../static/sharp/s.js";
import { SuitcaseIconLight as SuitcaseIconLightSharpDuotone, SuitcaseIconRegular as SuitcaseIconRegularSharpDuotone, SuitcaseIconSolid as SuitcaseIconSolidSharpDuotone, SuitcaseIconThin as SuitcaseIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SuitcaseIconDuoRegular as SuitcaseIconDuoRegularSlab, SuitcaseIconPressDuoRegular as SuitcaseIconPressDuoRegularSlab, SuitcaseIconPressRegular as SuitcaseIconPressRegularSlab, SuitcaseIconRegular as SuitcaseIconRegularSlab } from "../static/slab/s.js";
import { SuitcaseIconLight as SuitcaseIconLightThumbprint } from "../static/thumbprint/s.js";
import { SuitcaseIconDuoSemibold as SuitcaseIconDuoSemiboldUtility, SuitcaseIconFillSemibold as SuitcaseIconFillSemiboldUtility, SuitcaseIconSemibold as SuitcaseIconSemiboldUtility } from "../static/utility/s.js";
import { SuitcaseIconSolid as SuitcaseIconSolidVellum } from "../static/vellum/s.js";
import { SuitcaseIconSemibold as SuitcaseIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": SuitcaseIconRegularChisel,
  },
  "classic": {
    "light": SuitcaseIconLightClassic,
    "regular": SuitcaseIconRegularClassic,
    "solid": SuitcaseIconSolidClassic,
    "thin": SuitcaseIconThinClassic,
  },
  "duotone": {
    "default": SuitcaseIconDefaultDuotone,
    "light": SuitcaseIconLightDuotone,
    "regular": SuitcaseIconRegularDuotone,
    "thin": SuitcaseIconThinDuotone,
  },
  "etch": {
    "solid": SuitcaseIconSolidEtch,
  },
  "graphite": {
    "thin": SuitcaseIconThinGraphite,
  },
  "jelly": {
    "duo-regular": SuitcaseIconDuoRegularJelly,
    "fill-regular": SuitcaseIconFillRegularJelly,
    "regular": SuitcaseIconRegularJelly,
  },
  "mosaic": {
    "solid": SuitcaseIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": SuitcaseIconDuoSolidNotdog,
    "solid": SuitcaseIconSolidNotdog,
  },
  "pixel": {
    "regular": SuitcaseIconRegularPixel,
  },
  "sharp": {
    "light": SuitcaseIconLightSharp,
    "regular": SuitcaseIconRegularSharp,
    "solid": SuitcaseIconSolidSharp,
    "thin": SuitcaseIconThinSharp,
  },
  "sharp-duotone": {
    "light": SuitcaseIconLightSharpDuotone,
    "regular": SuitcaseIconRegularSharpDuotone,
    "solid": SuitcaseIconSolidSharpDuotone,
    "thin": SuitcaseIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": SuitcaseIconDuoRegularSlab,
    "press-duo-regular": SuitcaseIconPressDuoRegularSlab,
    "press-regular": SuitcaseIconPressRegularSlab,
    "regular": SuitcaseIconRegularSlab,
  },
  "thumbprint": {
    "light": SuitcaseIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": SuitcaseIconDuoSemiboldUtility,
    "fill-semibold": SuitcaseIconFillSemiboldUtility,
    "semibold": SuitcaseIconSemiboldUtility,
  },
  "vellum": {
    "solid": SuitcaseIconSolidVellum,
  },
  "whiteboard": {
    "semibold": SuitcaseIconSemiboldWhiteboard,
  },
};

export const SuitcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
