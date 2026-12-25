import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartPieIconRegular as ChartPieIconRegularChisel } from "../static/chisel/c.js";
import { ChartPieIconLight as ChartPieIconLightClassic, ChartPieIconRegular as ChartPieIconRegularClassic, ChartPieIconSolid as ChartPieIconSolidClassic, ChartPieIconThin as ChartPieIconThinClassic } from "../static/classic/c.js";
import { ChartPieIconDefault as ChartPieIconDefaultDuotone, ChartPieIconLight as ChartPieIconLightDuotone, ChartPieIconRegular as ChartPieIconRegularDuotone, ChartPieIconThin as ChartPieIconThinDuotone } from "../static/duotone/c.js";
import { ChartPieIconSolid as ChartPieIconSolidEtch } from "../static/etch/c.js";
import { ChartPieIconThin as ChartPieIconThinGraphite } from "../static/graphite/c.js";
import { ChartPieIconDuoRegular as ChartPieIconDuoRegularJelly, ChartPieIconFillRegular as ChartPieIconFillRegularJelly, ChartPieIconRegular as ChartPieIconRegularJelly } from "../static/jelly/c.js";
import { ChartPieIconSolid as ChartPieIconSolidMosaic } from "../static/mosaic/c.js";
import { ChartPieIconDuoSolid as ChartPieIconDuoSolidNotdog, ChartPieIconSolid as ChartPieIconSolidNotdog } from "../static/notdog/c.js";
import { ChartPieIconRegular as ChartPieIconRegularPixel } from "../static/pixel/c.js";
import { ChartPieIconLight as ChartPieIconLightSharp, ChartPieIconRegular as ChartPieIconRegularSharp, ChartPieIconSolid as ChartPieIconSolidSharp, ChartPieIconThin as ChartPieIconThinSharp } from "../static/sharp/c.js";
import { ChartPieIconLight as ChartPieIconLightSharpDuotone, ChartPieIconRegular as ChartPieIconRegularSharpDuotone, ChartPieIconSolid as ChartPieIconSolidSharpDuotone, ChartPieIconThin as ChartPieIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { ChartPieIconDuoRegular as ChartPieIconDuoRegularSlab, ChartPieIconPressDuoRegular as ChartPieIconPressDuoRegularSlab, ChartPieIconPressRegular as ChartPieIconPressRegularSlab, ChartPieIconRegular as ChartPieIconRegularSlab } from "../static/slab/c.js";
import { ChartPieIconLight as ChartPieIconLightThumbprint } from "../static/thumbprint/c.js";
import { ChartPieIconDuoSemibold as ChartPieIconDuoSemiboldUtility, ChartPieIconFillSemibold as ChartPieIconFillSemiboldUtility, ChartPieIconSemibold as ChartPieIconSemiboldUtility } from "../static/utility/c.js";
import { ChartPieIconSolid as ChartPieIconSolidVellum } from "../static/vellum/c.js";
import { ChartPieIconSemibold as ChartPieIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ChartPieIconRegularChisel,
  },
  "classic": {
    "light": ChartPieIconLightClassic,
    "regular": ChartPieIconRegularClassic,
    "solid": ChartPieIconSolidClassic,
    "thin": ChartPieIconThinClassic,
  },
  "duotone": {
    "default": ChartPieIconDefaultDuotone,
    "light": ChartPieIconLightDuotone,
    "regular": ChartPieIconRegularDuotone,
    "thin": ChartPieIconThinDuotone,
  },
  "etch": {
    "solid": ChartPieIconSolidEtch,
  },
  "graphite": {
    "thin": ChartPieIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ChartPieIconDuoRegularJelly,
    "fill-regular": ChartPieIconFillRegularJelly,
    "regular": ChartPieIconRegularJelly,
  },
  "mosaic": {
    "solid": ChartPieIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ChartPieIconDuoSolidNotdog,
    "solid": ChartPieIconSolidNotdog,
  },
  "pixel": {
    "regular": ChartPieIconRegularPixel,
  },
  "sharp": {
    "light": ChartPieIconLightSharp,
    "regular": ChartPieIconRegularSharp,
    "solid": ChartPieIconSolidSharp,
    "thin": ChartPieIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartPieIconLightSharpDuotone,
    "regular": ChartPieIconRegularSharpDuotone,
    "solid": ChartPieIconSolidSharpDuotone,
    "thin": ChartPieIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ChartPieIconDuoRegularSlab,
    "press-duo-regular": ChartPieIconPressDuoRegularSlab,
    "press-regular": ChartPieIconPressRegularSlab,
    "regular": ChartPieIconRegularSlab,
  },
  "thumbprint": {
    "light": ChartPieIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ChartPieIconDuoSemiboldUtility,
    "fill-semibold": ChartPieIconFillSemiboldUtility,
    "semibold": ChartPieIconSemiboldUtility,
  },
  "vellum": {
    "solid": ChartPieIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ChartPieIconSemiboldWhiteboard,
  },
};

export const ChartPieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
