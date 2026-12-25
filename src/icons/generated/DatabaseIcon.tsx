import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DatabaseIconRegular as DatabaseIconRegularChisel } from "../static/chisel/d.js";
import { DatabaseIconLight as DatabaseIconLightClassic, DatabaseIconRegular as DatabaseIconRegularClassic, DatabaseIconSolid as DatabaseIconSolidClassic, DatabaseIconThin as DatabaseIconThinClassic } from "../static/classic/d.js";
import { DatabaseIconDefault as DatabaseIconDefaultDuotone, DatabaseIconLight as DatabaseIconLightDuotone, DatabaseIconRegular as DatabaseIconRegularDuotone, DatabaseIconThin as DatabaseIconThinDuotone } from "../static/duotone/d.js";
import { DatabaseIconSolid as DatabaseIconSolidEtch } from "../static/etch/d.js";
import { DatabaseIconThin as DatabaseIconThinGraphite } from "../static/graphite/d.js";
import { DatabaseIconDuoRegular as DatabaseIconDuoRegularJelly, DatabaseIconFillRegular as DatabaseIconFillRegularJelly, DatabaseIconRegular as DatabaseIconRegularJelly } from "../static/jelly/d.js";
import { DatabaseIconSolid as DatabaseIconSolidMosaic } from "../static/mosaic/d.js";
import { DatabaseIconDuoSolid as DatabaseIconDuoSolidNotdog, DatabaseIconSolid as DatabaseIconSolidNotdog } from "../static/notdog/d.js";
import { DatabaseIconRegular as DatabaseIconRegularPixel } from "../static/pixel/d.js";
import { DatabaseIconLight as DatabaseIconLightSharp, DatabaseIconRegular as DatabaseIconRegularSharp, DatabaseIconSolid as DatabaseIconSolidSharp, DatabaseIconThin as DatabaseIconThinSharp } from "../static/sharp/d.js";
import { DatabaseIconLight as DatabaseIconLightSharpDuotone, DatabaseIconRegular as DatabaseIconRegularSharpDuotone, DatabaseIconSolid as DatabaseIconSolidSharpDuotone, DatabaseIconThin as DatabaseIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DatabaseIconDuoRegular as DatabaseIconDuoRegularSlab, DatabaseIconPressDuoRegular as DatabaseIconPressDuoRegularSlab, DatabaseIconPressRegular as DatabaseIconPressRegularSlab, DatabaseIconRegular as DatabaseIconRegularSlab } from "../static/slab/d.js";
import { DatabaseIconLight as DatabaseIconLightThumbprint } from "../static/thumbprint/d.js";
import { DatabaseIconDuoSemibold as DatabaseIconDuoSemiboldUtility, DatabaseIconFillSemibold as DatabaseIconFillSemiboldUtility, DatabaseIconSemibold as DatabaseIconSemiboldUtility } from "../static/utility/d.js";
import { DatabaseIconSolid as DatabaseIconSolidVellum } from "../static/vellum/d.js";
import { DatabaseIconSemibold as DatabaseIconSemiboldWhiteboard } from "../static/whiteboard/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": DatabaseIconRegularChisel,
  },
  "classic": {
    "light": DatabaseIconLightClassic,
    "regular": DatabaseIconRegularClassic,
    "solid": DatabaseIconSolidClassic,
    "thin": DatabaseIconThinClassic,
  },
  "duotone": {
    "default": DatabaseIconDefaultDuotone,
    "light": DatabaseIconLightDuotone,
    "regular": DatabaseIconRegularDuotone,
    "thin": DatabaseIconThinDuotone,
  },
  "etch": {
    "solid": DatabaseIconSolidEtch,
  },
  "graphite": {
    "thin": DatabaseIconThinGraphite,
  },
  "jelly": {
    "duo-regular": DatabaseIconDuoRegularJelly,
    "fill-regular": DatabaseIconFillRegularJelly,
    "regular": DatabaseIconRegularJelly,
  },
  "mosaic": {
    "solid": DatabaseIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": DatabaseIconDuoSolidNotdog,
    "solid": DatabaseIconSolidNotdog,
  },
  "pixel": {
    "regular": DatabaseIconRegularPixel,
  },
  "sharp": {
    "light": DatabaseIconLightSharp,
    "regular": DatabaseIconRegularSharp,
    "solid": DatabaseIconSolidSharp,
    "thin": DatabaseIconThinSharp,
  },
  "sharp-duotone": {
    "light": DatabaseIconLightSharpDuotone,
    "regular": DatabaseIconRegularSharpDuotone,
    "solid": DatabaseIconSolidSharpDuotone,
    "thin": DatabaseIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": DatabaseIconDuoRegularSlab,
    "press-duo-regular": DatabaseIconPressDuoRegularSlab,
    "press-regular": DatabaseIconPressRegularSlab,
    "regular": DatabaseIconRegularSlab,
  },
  "thumbprint": {
    "light": DatabaseIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": DatabaseIconDuoSemiboldUtility,
    "fill-semibold": DatabaseIconFillSemiboldUtility,
    "semibold": DatabaseIconSemiboldUtility,
  },
  "vellum": {
    "solid": DatabaseIconSolidVellum,
  },
  "whiteboard": {
    "semibold": DatabaseIconSemiboldWhiteboard,
  },
};

export const DatabaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
