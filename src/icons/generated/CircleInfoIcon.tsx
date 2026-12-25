import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleInfoIconRegular as CircleInfoIconRegularChisel } from "../static/chisel/c.js";
import { CircleInfoIconLight as CircleInfoIconLightClassic, CircleInfoIconRegular as CircleInfoIconRegularClassic, CircleInfoIconSolid as CircleInfoIconSolidClassic, CircleInfoIconThin as CircleInfoIconThinClassic } from "../static/classic/c.js";
import { CircleInfoIconDefault as CircleInfoIconDefaultDuotone, CircleInfoIconLight as CircleInfoIconLightDuotone, CircleInfoIconRegular as CircleInfoIconRegularDuotone, CircleInfoIconThin as CircleInfoIconThinDuotone } from "../static/duotone/c.js";
import { CircleInfoIconSolid as CircleInfoIconSolidEtch } from "../static/etch/c.js";
import { CircleInfoIconThin as CircleInfoIconThinGraphite } from "../static/graphite/c.js";
import { CircleInfoIconDuoRegular as CircleInfoIconDuoRegularJelly, CircleInfoIconFillRegular as CircleInfoIconFillRegularJelly, CircleInfoIconRegular as CircleInfoIconRegularJelly } from "../static/jelly/c.js";
import { CircleInfoIconSolid as CircleInfoIconSolidMosaic } from "../static/mosaic/c.js";
import { CircleInfoIconDuoSolid as CircleInfoIconDuoSolidNotdog, CircleInfoIconSolid as CircleInfoIconSolidNotdog } from "../static/notdog/c.js";
import { CircleInfoIconRegular as CircleInfoIconRegularPixel } from "../static/pixel/c.js";
import { CircleInfoIconLight as CircleInfoIconLightSharp, CircleInfoIconRegular as CircleInfoIconRegularSharp, CircleInfoIconSolid as CircleInfoIconSolidSharp, CircleInfoIconThin as CircleInfoIconThinSharp } from "../static/sharp/c.js";
import { CircleInfoIconLight as CircleInfoIconLightSharpDuotone, CircleInfoIconRegular as CircleInfoIconRegularSharpDuotone, CircleInfoIconSolid as CircleInfoIconSolidSharpDuotone, CircleInfoIconThin as CircleInfoIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CircleInfoIconDuoRegular as CircleInfoIconDuoRegularSlab, CircleInfoIconPressDuoRegular as CircleInfoIconPressDuoRegularSlab, CircleInfoIconPressRegular as CircleInfoIconPressRegularSlab, CircleInfoIconRegular as CircleInfoIconRegularSlab } from "../static/slab/c.js";
import { CircleInfoIconLight as CircleInfoIconLightThumbprint } from "../static/thumbprint/c.js";
import { CircleInfoIconDuoSemibold as CircleInfoIconDuoSemiboldUtility, CircleInfoIconFillSemibold as CircleInfoIconFillSemiboldUtility, CircleInfoIconSemibold as CircleInfoIconSemiboldUtility } from "../static/utility/c.js";
import { CircleInfoIconSolid as CircleInfoIconSolidVellum } from "../static/vellum/c.js";
import { CircleInfoIconSemibold as CircleInfoIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CircleInfoIconRegularChisel,
  },
  "classic": {
    "light": CircleInfoIconLightClassic,
    "regular": CircleInfoIconRegularClassic,
    "solid": CircleInfoIconSolidClassic,
    "thin": CircleInfoIconThinClassic,
  },
  "duotone": {
    "default": CircleInfoIconDefaultDuotone,
    "light": CircleInfoIconLightDuotone,
    "regular": CircleInfoIconRegularDuotone,
    "thin": CircleInfoIconThinDuotone,
  },
  "etch": {
    "solid": CircleInfoIconSolidEtch,
  },
  "graphite": {
    "thin": CircleInfoIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CircleInfoIconDuoRegularJelly,
    "fill-regular": CircleInfoIconFillRegularJelly,
    "regular": CircleInfoIconRegularJelly,
  },
  "mosaic": {
    "solid": CircleInfoIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CircleInfoIconDuoSolidNotdog,
    "solid": CircleInfoIconSolidNotdog,
  },
  "pixel": {
    "regular": CircleInfoIconRegularPixel,
  },
  "sharp": {
    "light": CircleInfoIconLightSharp,
    "regular": CircleInfoIconRegularSharp,
    "solid": CircleInfoIconSolidSharp,
    "thin": CircleInfoIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleInfoIconLightSharpDuotone,
    "regular": CircleInfoIconRegularSharpDuotone,
    "solid": CircleInfoIconSolidSharpDuotone,
    "thin": CircleInfoIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CircleInfoIconDuoRegularSlab,
    "press-duo-regular": CircleInfoIconPressDuoRegularSlab,
    "press-regular": CircleInfoIconPressRegularSlab,
    "regular": CircleInfoIconRegularSlab,
  },
  "thumbprint": {
    "light": CircleInfoIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CircleInfoIconDuoSemiboldUtility,
    "fill-semibold": CircleInfoIconFillSemiboldUtility,
    "semibold": CircleInfoIconSemiboldUtility,
  },
  "vellum": {
    "solid": CircleInfoIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CircleInfoIconSemiboldWhiteboard,
  },
};

export const CircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
