import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightArrowLeftIconRegular as ArrowRightArrowLeftIconRegularChisel } from "../static/chisel/a.js";
import { ArrowRightArrowLeftIconLight as ArrowRightArrowLeftIconLightClassic, ArrowRightArrowLeftIconRegular as ArrowRightArrowLeftIconRegularClassic, ArrowRightArrowLeftIconSolid as ArrowRightArrowLeftIconSolidClassic, ArrowRightArrowLeftIconThin as ArrowRightArrowLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowRightArrowLeftIconDefault as ArrowRightArrowLeftIconDefaultDuotone, ArrowRightArrowLeftIconLight as ArrowRightArrowLeftIconLightDuotone, ArrowRightArrowLeftIconRegular as ArrowRightArrowLeftIconRegularDuotone, ArrowRightArrowLeftIconThin as ArrowRightArrowLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightArrowLeftIconSolid as ArrowRightArrowLeftIconSolidEtch } from "../static/etch/a.js";
import { ArrowRightArrowLeftIconThin as ArrowRightArrowLeftIconThinGraphite } from "../static/graphite/a.js";
import { ArrowRightArrowLeftIconDuoRegular as ArrowRightArrowLeftIconDuoRegularJelly, ArrowRightArrowLeftIconFillRegular as ArrowRightArrowLeftIconFillRegularJelly, ArrowRightArrowLeftIconRegular as ArrowRightArrowLeftIconRegularJelly } from "../static/jelly/a.js";
import { ArrowRightArrowLeftIconSolid as ArrowRightArrowLeftIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowRightArrowLeftIconDuoSolid as ArrowRightArrowLeftIconDuoSolidNotdog, ArrowRightArrowLeftIconSolid as ArrowRightArrowLeftIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowRightArrowLeftIconRegular as ArrowRightArrowLeftIconRegularPixel } from "../static/pixel/a.js";
import { ArrowRightArrowLeftIconLight as ArrowRightArrowLeftIconLightSharp, ArrowRightArrowLeftIconRegular as ArrowRightArrowLeftIconRegularSharp, ArrowRightArrowLeftIconSolid as ArrowRightArrowLeftIconSolidSharp, ArrowRightArrowLeftIconThin as ArrowRightArrowLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightArrowLeftIconLight as ArrowRightArrowLeftIconLightSharpDuotone, ArrowRightArrowLeftIconRegular as ArrowRightArrowLeftIconRegularSharpDuotone, ArrowRightArrowLeftIconSolid as ArrowRightArrowLeftIconSolidSharpDuotone, ArrowRightArrowLeftIconThin as ArrowRightArrowLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowRightArrowLeftIconDuoRegular as ArrowRightArrowLeftIconDuoRegularSlab, ArrowRightArrowLeftIconPressDuoRegular as ArrowRightArrowLeftIconPressDuoRegularSlab, ArrowRightArrowLeftIconPressRegular as ArrowRightArrowLeftIconPressRegularSlab, ArrowRightArrowLeftIconRegular as ArrowRightArrowLeftIconRegularSlab } from "../static/slab/a.js";
import { ArrowRightArrowLeftIconLight as ArrowRightArrowLeftIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowRightArrowLeftIconDuoSemibold as ArrowRightArrowLeftIconDuoSemiboldUtility, ArrowRightArrowLeftIconFillSemibold as ArrowRightArrowLeftIconFillSemiboldUtility, ArrowRightArrowLeftIconSemibold as ArrowRightArrowLeftIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowRightArrowLeftIconSolid as ArrowRightArrowLeftIconSolidVellum } from "../static/vellum/a.js";
import { ArrowRightArrowLeftIconSemibold as ArrowRightArrowLeftIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowRightArrowLeftIconRegularChisel,
  },
  "classic": {
    "light": ArrowRightArrowLeftIconLightClassic,
    "regular": ArrowRightArrowLeftIconRegularClassic,
    "solid": ArrowRightArrowLeftIconSolidClassic,
    "thin": ArrowRightArrowLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightArrowLeftIconDefaultDuotone,
    "light": ArrowRightArrowLeftIconLightDuotone,
    "regular": ArrowRightArrowLeftIconRegularDuotone,
    "thin": ArrowRightArrowLeftIconThinDuotone,
  },
  "etch": {
    "solid": ArrowRightArrowLeftIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowRightArrowLeftIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowRightArrowLeftIconDuoRegularJelly,
    "fill-regular": ArrowRightArrowLeftIconFillRegularJelly,
    "regular": ArrowRightArrowLeftIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowRightArrowLeftIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowRightArrowLeftIconDuoSolidNotdog,
    "solid": ArrowRightArrowLeftIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowRightArrowLeftIconRegularPixel,
  },
  "sharp": {
    "light": ArrowRightArrowLeftIconLightSharp,
    "regular": ArrowRightArrowLeftIconRegularSharp,
    "solid": ArrowRightArrowLeftIconSolidSharp,
    "thin": ArrowRightArrowLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightArrowLeftIconLightSharpDuotone,
    "regular": ArrowRightArrowLeftIconRegularSharpDuotone,
    "solid": ArrowRightArrowLeftIconSolidSharpDuotone,
    "thin": ArrowRightArrowLeftIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowRightArrowLeftIconDuoRegularSlab,
    "press-duo-regular": ArrowRightArrowLeftIconPressDuoRegularSlab,
    "press-regular": ArrowRightArrowLeftIconPressRegularSlab,
    "regular": ArrowRightArrowLeftIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowRightArrowLeftIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowRightArrowLeftIconDuoSemiboldUtility,
    "fill-semibold": ArrowRightArrowLeftIconFillSemiboldUtility,
    "semibold": ArrowRightArrowLeftIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowRightArrowLeftIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowRightArrowLeftIconSemiboldWhiteboard,
  },
};

export const ArrowRightArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
