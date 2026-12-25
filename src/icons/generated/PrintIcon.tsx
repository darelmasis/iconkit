import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PrintIconRegular as PrintIconRegularChisel } from "../static/chisel/p.js";
import { PrintIconLight as PrintIconLightClassic, PrintIconRegular as PrintIconRegularClassic, PrintIconSolid as PrintIconSolidClassic, PrintIconThin as PrintIconThinClassic } from "../static/classic/p.js";
import { PrintIconDefault as PrintIconDefaultDuotone, PrintIconLight as PrintIconLightDuotone, PrintIconRegular as PrintIconRegularDuotone, PrintIconThin as PrintIconThinDuotone } from "../static/duotone/p.js";
import { PrintIconSolid as PrintIconSolidEtch } from "../static/etch/p.js";
import { PrintIconThin as PrintIconThinGraphite } from "../static/graphite/p.js";
import { PrintIconDuoRegular as PrintIconDuoRegularJelly, PrintIconFillRegular as PrintIconFillRegularJelly, PrintIconRegular as PrintIconRegularJelly } from "../static/jelly/p.js";
import { PrintIconSolid as PrintIconSolidMosaic } from "../static/mosaic/p.js";
import { PrintIconDuoSolid as PrintIconDuoSolidNotdog, PrintIconSolid as PrintIconSolidNotdog } from "../static/notdog/p.js";
import { PrintIconRegular as PrintIconRegularPixel } from "../static/pixel/p.js";
import { PrintIconLight as PrintIconLightSharp, PrintIconRegular as PrintIconRegularSharp, PrintIconSolid as PrintIconSolidSharp, PrintIconThin as PrintIconThinSharp } from "../static/sharp/p.js";
import { PrintIconLight as PrintIconLightSharpDuotone, PrintIconRegular as PrintIconRegularSharpDuotone, PrintIconSolid as PrintIconSolidSharpDuotone, PrintIconThin as PrintIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PrintIconDuoRegular as PrintIconDuoRegularSlab, PrintIconPressDuoRegular as PrintIconPressDuoRegularSlab, PrintIconPressRegular as PrintIconPressRegularSlab, PrintIconRegular as PrintIconRegularSlab } from "../static/slab/p.js";
import { PrintIconLight as PrintIconLightThumbprint } from "../static/thumbprint/p.js";
import { PrintIconDuoSemibold as PrintIconDuoSemiboldUtility, PrintIconFillSemibold as PrintIconFillSemiboldUtility, PrintIconSemibold as PrintIconSemiboldUtility } from "../static/utility/p.js";
import { PrintIconSolid as PrintIconSolidVellum } from "../static/vellum/p.js";
import { PrintIconSemibold as PrintIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PrintIconRegularChisel,
  },
  "classic": {
    "light": PrintIconLightClassic,
    "regular": PrintIconRegularClassic,
    "solid": PrintIconSolidClassic,
    "thin": PrintIconThinClassic,
  },
  "duotone": {
    "default": PrintIconDefaultDuotone,
    "light": PrintIconLightDuotone,
    "regular": PrintIconRegularDuotone,
    "thin": PrintIconThinDuotone,
  },
  "etch": {
    "solid": PrintIconSolidEtch,
  },
  "graphite": {
    "thin": PrintIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PrintIconDuoRegularJelly,
    "fill-regular": PrintIconFillRegularJelly,
    "regular": PrintIconRegularJelly,
  },
  "mosaic": {
    "solid": PrintIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PrintIconDuoSolidNotdog,
    "solid": PrintIconSolidNotdog,
  },
  "pixel": {
    "regular": PrintIconRegularPixel,
  },
  "sharp": {
    "light": PrintIconLightSharp,
    "regular": PrintIconRegularSharp,
    "solid": PrintIconSolidSharp,
    "thin": PrintIconThinSharp,
  },
  "sharp-duotone": {
    "light": PrintIconLightSharpDuotone,
    "regular": PrintIconRegularSharpDuotone,
    "solid": PrintIconSolidSharpDuotone,
    "thin": PrintIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PrintIconDuoRegularSlab,
    "press-duo-regular": PrintIconPressDuoRegularSlab,
    "press-regular": PrintIconPressRegularSlab,
    "regular": PrintIconRegularSlab,
  },
  "thumbprint": {
    "light": PrintIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PrintIconDuoSemiboldUtility,
    "fill-semibold": PrintIconFillSemiboldUtility,
    "semibold": PrintIconSemiboldUtility,
  },
  "vellum": {
    "solid": PrintIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PrintIconSemiboldWhiteboard,
  },
};

export const PrintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
