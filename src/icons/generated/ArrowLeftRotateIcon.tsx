import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftRotateIconRegular as ArrowLeftRotateIconRegularChisel } from "../static/chisel/a.js";
import { ArrowLeftRotateIconLight as ArrowLeftRotateIconLightClassic, ArrowLeftRotateIconRegular as ArrowLeftRotateIconRegularClassic, ArrowLeftRotateIconSolid as ArrowLeftRotateIconSolidClassic, ArrowLeftRotateIconThin as ArrowLeftRotateIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftRotateIconDefault as ArrowLeftRotateIconDefaultDuotone, ArrowLeftRotateIconLight as ArrowLeftRotateIconLightDuotone, ArrowLeftRotateIconRegular as ArrowLeftRotateIconRegularDuotone, ArrowLeftRotateIconThin as ArrowLeftRotateIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftRotateIconSolid as ArrowLeftRotateIconSolidEtch } from "../static/etch/a.js";
import { ArrowLeftRotateIconThin as ArrowLeftRotateIconThinGraphite } from "../static/graphite/a.js";
import { ArrowLeftRotateIconDuoRegular as ArrowLeftRotateIconDuoRegularJelly, ArrowLeftRotateIconFillRegular as ArrowLeftRotateIconFillRegularJelly, ArrowLeftRotateIconRegular as ArrowLeftRotateIconRegularJelly } from "../static/jelly/a.js";
import { ArrowLeftRotateIconSolid as ArrowLeftRotateIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowLeftRotateIconDuoSolid as ArrowLeftRotateIconDuoSolidNotdog, ArrowLeftRotateIconSolid as ArrowLeftRotateIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowLeftRotateIconRegular as ArrowLeftRotateIconRegularPixel } from "../static/pixel/a.js";
import { ArrowLeftRotateIconLight as ArrowLeftRotateIconLightSharp, ArrowLeftRotateIconRegular as ArrowLeftRotateIconRegularSharp, ArrowLeftRotateIconSolid as ArrowLeftRotateIconSolidSharp, ArrowLeftRotateIconThin as ArrowLeftRotateIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftRotateIconLight as ArrowLeftRotateIconLightSharpDuotone, ArrowLeftRotateIconRegular as ArrowLeftRotateIconRegularSharpDuotone, ArrowLeftRotateIconSolid as ArrowLeftRotateIconSolidSharpDuotone, ArrowLeftRotateIconThin as ArrowLeftRotateIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowLeftRotateIconDuoRegular as ArrowLeftRotateIconDuoRegularSlab, ArrowLeftRotateIconPressDuoRegular as ArrowLeftRotateIconPressDuoRegularSlab, ArrowLeftRotateIconPressRegular as ArrowLeftRotateIconPressRegularSlab, ArrowLeftRotateIconRegular as ArrowLeftRotateIconRegularSlab } from "../static/slab/a.js";
import { ArrowLeftRotateIconLight as ArrowLeftRotateIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowLeftRotateIconDuoSemibold as ArrowLeftRotateIconDuoSemiboldUtility, ArrowLeftRotateIconFillSemibold as ArrowLeftRotateIconFillSemiboldUtility, ArrowLeftRotateIconSemibold as ArrowLeftRotateIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowLeftRotateIconSolid as ArrowLeftRotateIconSolidVellum } from "../static/vellum/a.js";
import { ArrowLeftRotateIconSemibold as ArrowLeftRotateIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowLeftRotateIconRegularChisel,
  },
  "classic": {
    "light": ArrowLeftRotateIconLightClassic,
    "regular": ArrowLeftRotateIconRegularClassic,
    "solid": ArrowLeftRotateIconSolidClassic,
    "thin": ArrowLeftRotateIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftRotateIconDefaultDuotone,
    "light": ArrowLeftRotateIconLightDuotone,
    "regular": ArrowLeftRotateIconRegularDuotone,
    "thin": ArrowLeftRotateIconThinDuotone,
  },
  "etch": {
    "solid": ArrowLeftRotateIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowLeftRotateIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowLeftRotateIconDuoRegularJelly,
    "fill-regular": ArrowLeftRotateIconFillRegularJelly,
    "regular": ArrowLeftRotateIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowLeftRotateIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowLeftRotateIconDuoSolidNotdog,
    "solid": ArrowLeftRotateIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowLeftRotateIconRegularPixel,
  },
  "sharp": {
    "light": ArrowLeftRotateIconLightSharp,
    "regular": ArrowLeftRotateIconRegularSharp,
    "solid": ArrowLeftRotateIconSolidSharp,
    "thin": ArrowLeftRotateIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftRotateIconLightSharpDuotone,
    "regular": ArrowLeftRotateIconRegularSharpDuotone,
    "solid": ArrowLeftRotateIconSolidSharpDuotone,
    "thin": ArrowLeftRotateIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowLeftRotateIconDuoRegularSlab,
    "press-duo-regular": ArrowLeftRotateIconPressDuoRegularSlab,
    "press-regular": ArrowLeftRotateIconPressRegularSlab,
    "regular": ArrowLeftRotateIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowLeftRotateIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowLeftRotateIconDuoSemiboldUtility,
    "fill-semibold": ArrowLeftRotateIconFillSemiboldUtility,
    "semibold": ArrowLeftRotateIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowLeftRotateIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowLeftRotateIconSemiboldWhiteboard,
  },
};

export const ArrowLeftRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
