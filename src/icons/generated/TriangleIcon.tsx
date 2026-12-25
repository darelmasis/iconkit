import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TriangleIconRegular as TriangleIconRegularChisel } from "../static/chisel/t.js";
import { TriangleIconLight as TriangleIconLightClassic, TriangleIconRegular as TriangleIconRegularClassic, TriangleIconSolid as TriangleIconSolidClassic, TriangleIconThin as TriangleIconThinClassic } from "../static/classic/t.js";
import { TriangleIconLight as TriangleIconLightDuotone, TriangleIconRegular as TriangleIconRegularDuotone, TriangleIconThin as TriangleIconThinDuotone } from "../static/duotone/t.js";
import { TriangleIconSolid as TriangleIconSolidEtch } from "../static/etch/t.js";
import { TriangleIconThin as TriangleIconThinGraphite } from "../static/graphite/t.js";
import { TriangleIconDuoRegular as TriangleIconDuoRegularJelly, TriangleIconFillRegular as TriangleIconFillRegularJelly, TriangleIconRegular as TriangleIconRegularJelly } from "../static/jelly/t.js";
import { TriangleIconSolid as TriangleIconSolidMosaic } from "../static/mosaic/t.js";
import { TriangleIconDuoSolid as TriangleIconDuoSolidNotdog, TriangleIconSolid as TriangleIconSolidNotdog } from "../static/notdog/t.js";
import { TriangleIconRegular as TriangleIconRegularPixel } from "../static/pixel/t.js";
import { TriangleIconLight as TriangleIconLightSharp, TriangleIconRegular as TriangleIconRegularSharp, TriangleIconSolid as TriangleIconSolidSharp, TriangleIconThin as TriangleIconThinSharp } from "../static/sharp/t.js";
import { TriangleIconLight as TriangleIconLightSharpDuotone, TriangleIconRegular as TriangleIconRegularSharpDuotone, TriangleIconThin as TriangleIconThinSharpDuotone } from "../static/sharp-duotone/t.js";
import { TriangleIconDuoRegular as TriangleIconDuoRegularSlab, TriangleIconPressDuoRegular as TriangleIconPressDuoRegularSlab, TriangleIconPressRegular as TriangleIconPressRegularSlab, TriangleIconRegular as TriangleIconRegularSlab } from "../static/slab/t.js";
import { TriangleIconLight as TriangleIconLightThumbprint } from "../static/thumbprint/t.js";
import { TriangleIconDuoSemibold as TriangleIconDuoSemiboldUtility, TriangleIconFillSemibold as TriangleIconFillSemiboldUtility, TriangleIconSemibold as TriangleIconSemiboldUtility } from "../static/utility/t.js";
import { TriangleIconSolid as TriangleIconSolidVellum } from "../static/vellum/t.js";
import { TriangleIconSemibold as TriangleIconSemiboldWhiteboard } from "../static/whiteboard/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": TriangleIconRegularChisel,
  },
  "classic": {
    "light": TriangleIconLightClassic,
    "regular": TriangleIconRegularClassic,
    "solid": TriangleIconSolidClassic,
    "thin": TriangleIconThinClassic,
  },
  "duotone": {
    "light": TriangleIconLightDuotone,
    "regular": TriangleIconRegularDuotone,
    "thin": TriangleIconThinDuotone,
  },
  "etch": {
    "solid": TriangleIconSolidEtch,
  },
  "graphite": {
    "thin": TriangleIconThinGraphite,
  },
  "jelly": {
    "duo-regular": TriangleIconDuoRegularJelly,
    "fill-regular": TriangleIconFillRegularJelly,
    "regular": TriangleIconRegularJelly,
  },
  "mosaic": {
    "solid": TriangleIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": TriangleIconDuoSolidNotdog,
    "solid": TriangleIconSolidNotdog,
  },
  "pixel": {
    "regular": TriangleIconRegularPixel,
  },
  "sharp": {
    "light": TriangleIconLightSharp,
    "regular": TriangleIconRegularSharp,
    "solid": TriangleIconSolidSharp,
    "thin": TriangleIconThinSharp,
  },
  "sharp-duotone": {
    "light": TriangleIconLightSharpDuotone,
    "regular": TriangleIconRegularSharpDuotone,
    "thin": TriangleIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": TriangleIconDuoRegularSlab,
    "press-duo-regular": TriangleIconPressDuoRegularSlab,
    "press-regular": TriangleIconPressRegularSlab,
    "regular": TriangleIconRegularSlab,
  },
  "thumbprint": {
    "light": TriangleIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": TriangleIconDuoSemiboldUtility,
    "fill-semibold": TriangleIconFillSemiboldUtility,
    "semibold": TriangleIconSemiboldUtility,
  },
  "vellum": {
    "solid": TriangleIconSolidVellum,
  },
  "whiteboard": {
    "semibold": TriangleIconSemiboldWhiteboard,
  },
};

export const TriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
