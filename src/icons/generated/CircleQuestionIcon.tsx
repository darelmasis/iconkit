import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleQuestionIconRegular as CircleQuestionIconRegularChisel } from "../static/chisel/c.js";
import { CircleQuestionIconLight as CircleQuestionIconLightClassic, CircleQuestionIconRegular as CircleQuestionIconRegularClassic, CircleQuestionIconSolid as CircleQuestionIconSolidClassic, CircleQuestionIconThin as CircleQuestionIconThinClassic } from "../static/classic/c.js";
import { CircleQuestionIconDefault as CircleQuestionIconDefaultDuotone, CircleQuestionIconLight as CircleQuestionIconLightDuotone, CircleQuestionIconRegular as CircleQuestionIconRegularDuotone, CircleQuestionIconThin as CircleQuestionIconThinDuotone } from "../static/duotone/c.js";
import { CircleQuestionIconSolid as CircleQuestionIconSolidEtch } from "../static/etch/c.js";
import { CircleQuestionIconThin as CircleQuestionIconThinGraphite } from "../static/graphite/c.js";
import { CircleQuestionIconDuoRegular as CircleQuestionIconDuoRegularJelly, CircleQuestionIconFillRegular as CircleQuestionIconFillRegularJelly, CircleQuestionIconRegular as CircleQuestionIconRegularJelly } from "../static/jelly/c.js";
import { CircleQuestionIconSolid as CircleQuestionIconSolidMosaic } from "../static/mosaic/c.js";
import { CircleQuestionIconDuoSolid as CircleQuestionIconDuoSolidNotdog, CircleQuestionIconSolid as CircleQuestionIconSolidNotdog } from "../static/notdog/c.js";
import { CircleQuestionIconRegular as CircleQuestionIconRegularPixel } from "../static/pixel/c.js";
import { CircleQuestionIconLight as CircleQuestionIconLightSharp, CircleQuestionIconRegular as CircleQuestionIconRegularSharp, CircleQuestionIconSolid as CircleQuestionIconSolidSharp, CircleQuestionIconThin as CircleQuestionIconThinSharp } from "../static/sharp/c.js";
import { CircleQuestionIconLight as CircleQuestionIconLightSharpDuotone, CircleQuestionIconRegular as CircleQuestionIconRegularSharpDuotone, CircleQuestionIconSolid as CircleQuestionIconSolidSharpDuotone, CircleQuestionIconThin as CircleQuestionIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CircleQuestionIconDuoRegular as CircleQuestionIconDuoRegularSlab, CircleQuestionIconPressDuoRegular as CircleQuestionIconPressDuoRegularSlab, CircleQuestionIconPressRegular as CircleQuestionIconPressRegularSlab, CircleQuestionIconRegular as CircleQuestionIconRegularSlab } from "../static/slab/c.js";
import { CircleQuestionIconLight as CircleQuestionIconLightThumbprint } from "../static/thumbprint/c.js";
import { CircleQuestionIconDuoSemibold as CircleQuestionIconDuoSemiboldUtility, CircleQuestionIconFillSemibold as CircleQuestionIconFillSemiboldUtility, CircleQuestionIconSemibold as CircleQuestionIconSemiboldUtility } from "../static/utility/c.js";
import { CircleQuestionIconSolid as CircleQuestionIconSolidVellum } from "../static/vellum/c.js";
import { CircleQuestionIconSemibold as CircleQuestionIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CircleQuestionIconRegularChisel,
  },
  "classic": {
    "light": CircleQuestionIconLightClassic,
    "regular": CircleQuestionIconRegularClassic,
    "solid": CircleQuestionIconSolidClassic,
    "thin": CircleQuestionIconThinClassic,
  },
  "duotone": {
    "default": CircleQuestionIconDefaultDuotone,
    "light": CircleQuestionIconLightDuotone,
    "regular": CircleQuestionIconRegularDuotone,
    "thin": CircleQuestionIconThinDuotone,
  },
  "etch": {
    "solid": CircleQuestionIconSolidEtch,
  },
  "graphite": {
    "thin": CircleQuestionIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CircleQuestionIconDuoRegularJelly,
    "fill-regular": CircleQuestionIconFillRegularJelly,
    "regular": CircleQuestionIconRegularJelly,
  },
  "mosaic": {
    "solid": CircleQuestionIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CircleQuestionIconDuoSolidNotdog,
    "solid": CircleQuestionIconSolidNotdog,
  },
  "pixel": {
    "regular": CircleQuestionIconRegularPixel,
  },
  "sharp": {
    "light": CircleQuestionIconLightSharp,
    "regular": CircleQuestionIconRegularSharp,
    "solid": CircleQuestionIconSolidSharp,
    "thin": CircleQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleQuestionIconLightSharpDuotone,
    "regular": CircleQuestionIconRegularSharpDuotone,
    "solid": CircleQuestionIconSolidSharpDuotone,
    "thin": CircleQuestionIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CircleQuestionIconDuoRegularSlab,
    "press-duo-regular": CircleQuestionIconPressDuoRegularSlab,
    "press-regular": CircleQuestionIconPressRegularSlab,
    "regular": CircleQuestionIconRegularSlab,
  },
  "thumbprint": {
    "light": CircleQuestionIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CircleQuestionIconDuoSemiboldUtility,
    "fill-semibold": CircleQuestionIconFillSemiboldUtility,
    "semibold": CircleQuestionIconSemiboldUtility,
  },
  "vellum": {
    "solid": CircleQuestionIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CircleQuestionIconSemiboldWhiteboard,
  },
};

export const CircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
