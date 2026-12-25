import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { QuestionIconRegular as QuestionIconRegularChisel } from "../static/chisel/q.js";
import { QuestionIconLight as QuestionIconLightClassic, QuestionIconRegular as QuestionIconRegularClassic, QuestionIconSolid as QuestionIconSolidClassic, QuestionIconThin as QuestionIconThinClassic } from "../static/classic/q.js";
import { QuestionIconDefault as QuestionIconDefaultDuotone, QuestionIconLight as QuestionIconLightDuotone, QuestionIconRegular as QuestionIconRegularDuotone, QuestionIconThin as QuestionIconThinDuotone } from "../static/duotone/q.js";
import { QuestionIconSolid as QuestionIconSolidEtch } from "../static/etch/q.js";
import { QuestionIconThin as QuestionIconThinGraphite } from "../static/graphite/q.js";
import { QuestionIconDuoRegular as QuestionIconDuoRegularJelly, QuestionIconFillRegular as QuestionIconFillRegularJelly, QuestionIconRegular as QuestionIconRegularJelly } from "../static/jelly/q.js";
import { QuestionIconSolid as QuestionIconSolidMosaic } from "../static/mosaic/q.js";
import { QuestionIconDuoSolid as QuestionIconDuoSolidNotdog, QuestionIconSolid as QuestionIconSolidNotdog } from "../static/notdog/q.js";
import { QuestionIconRegular as QuestionIconRegularPixel } from "../static/pixel/q.js";
import { QuestionIconLight as QuestionIconLightSharp, QuestionIconRegular as QuestionIconRegularSharp, QuestionIconSolid as QuestionIconSolidSharp, QuestionIconThin as QuestionIconThinSharp } from "../static/sharp/q.js";
import { QuestionIconLight as QuestionIconLightSharpDuotone, QuestionIconRegular as QuestionIconRegularSharpDuotone, QuestionIconSolid as QuestionIconSolidSharpDuotone, QuestionIconThin as QuestionIconThinSharpDuotone } from "../static/sharp-duotone/q.js";
import { QuestionIconDuoRegular as QuestionIconDuoRegularSlab, QuestionIconPressDuoRegular as QuestionIconPressDuoRegularSlab, QuestionIconPressRegular as QuestionIconPressRegularSlab, QuestionIconRegular as QuestionIconRegularSlab } from "../static/slab/q.js";
import { QuestionIconLight as QuestionIconLightThumbprint } from "../static/thumbprint/q.js";
import { QuestionIconDuoSemibold as QuestionIconDuoSemiboldUtility, QuestionIconFillSemibold as QuestionIconFillSemiboldUtility, QuestionIconSemibold as QuestionIconSemiboldUtility } from "../static/utility/q.js";
import { QuestionIconSolid as QuestionIconSolidVellum } from "../static/vellum/q.js";
import { QuestionIconSemibold as QuestionIconSemiboldWhiteboard } from "../static/whiteboard/q.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": QuestionIconRegularChisel,
  },
  "classic": {
    "light": QuestionIconLightClassic,
    "regular": QuestionIconRegularClassic,
    "solid": QuestionIconSolidClassic,
    "thin": QuestionIconThinClassic,
  },
  "duotone": {
    "default": QuestionIconDefaultDuotone,
    "light": QuestionIconLightDuotone,
    "regular": QuestionIconRegularDuotone,
    "thin": QuestionIconThinDuotone,
  },
  "etch": {
    "solid": QuestionIconSolidEtch,
  },
  "graphite": {
    "thin": QuestionIconThinGraphite,
  },
  "jelly": {
    "duo-regular": QuestionIconDuoRegularJelly,
    "fill-regular": QuestionIconFillRegularJelly,
    "regular": QuestionIconRegularJelly,
  },
  "mosaic": {
    "solid": QuestionIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": QuestionIconDuoSolidNotdog,
    "solid": QuestionIconSolidNotdog,
  },
  "pixel": {
    "regular": QuestionIconRegularPixel,
  },
  "sharp": {
    "light": QuestionIconLightSharp,
    "regular": QuestionIconRegularSharp,
    "solid": QuestionIconSolidSharp,
    "thin": QuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": QuestionIconLightSharpDuotone,
    "regular": QuestionIconRegularSharpDuotone,
    "solid": QuestionIconSolidSharpDuotone,
    "thin": QuestionIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": QuestionIconDuoRegularSlab,
    "press-duo-regular": QuestionIconPressDuoRegularSlab,
    "press-regular": QuestionIconPressRegularSlab,
    "regular": QuestionIconRegularSlab,
  },
  "thumbprint": {
    "light": QuestionIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": QuestionIconDuoSemiboldUtility,
    "fill-semibold": QuestionIconFillSemiboldUtility,
    "semibold": QuestionIconSemiboldUtility,
  },
  "vellum": {
    "solid": QuestionIconSolidVellum,
  },
  "whiteboard": {
    "semibold": QuestionIconSemiboldWhiteboard,
  },
};

export const QuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
