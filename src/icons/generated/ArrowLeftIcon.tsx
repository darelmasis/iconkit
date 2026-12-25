import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftIconRegular as ArrowLeftIconRegularChisel } from "../static/chisel/a.js";
import { ArrowLeftIconLight as ArrowLeftIconLightClassic, ArrowLeftIconRegular as ArrowLeftIconRegularClassic, ArrowLeftIconSolid as ArrowLeftIconSolidClassic, ArrowLeftIconThin as ArrowLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftIconDefault as ArrowLeftIconDefaultDuotone, ArrowLeftIconLight as ArrowLeftIconLightDuotone, ArrowLeftIconRegular as ArrowLeftIconRegularDuotone, ArrowLeftIconThin as ArrowLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftIconSolid as ArrowLeftIconSolidEtch } from "../static/etch/a.js";
import { ArrowLeftIconThin as ArrowLeftIconThinGraphite } from "../static/graphite/a.js";
import { ArrowLeftIconDuoRegular as ArrowLeftIconDuoRegularJelly, ArrowLeftIconFillRegular as ArrowLeftIconFillRegularJelly, ArrowLeftIconRegular as ArrowLeftIconRegularJelly } from "../static/jelly/a.js";
import { ArrowLeftIconSolid as ArrowLeftIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowLeftIconDuoSolid as ArrowLeftIconDuoSolidNotdog, ArrowLeftIconSolid as ArrowLeftIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowLeftIconRegular as ArrowLeftIconRegularPixel } from "../static/pixel/a.js";
import { ArrowLeftIconLight as ArrowLeftIconLightSharp, ArrowLeftIconRegular as ArrowLeftIconRegularSharp, ArrowLeftIconSolid as ArrowLeftIconSolidSharp, ArrowLeftIconThin as ArrowLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftIconLight as ArrowLeftIconLightSharpDuotone, ArrowLeftIconRegular as ArrowLeftIconRegularSharpDuotone, ArrowLeftIconSolid as ArrowLeftIconSolidSharpDuotone, ArrowLeftIconThin as ArrowLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowLeftIconDuoRegular as ArrowLeftIconDuoRegularSlab, ArrowLeftIconPressDuoRegular as ArrowLeftIconPressDuoRegularSlab, ArrowLeftIconPressRegular as ArrowLeftIconPressRegularSlab, ArrowLeftIconRegular as ArrowLeftIconRegularSlab } from "../static/slab/a.js";
import { ArrowLeftIconLight as ArrowLeftIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowLeftIconDuoSemibold as ArrowLeftIconDuoSemiboldUtility, ArrowLeftIconFillSemibold as ArrowLeftIconFillSemiboldUtility, ArrowLeftIconSemibold as ArrowLeftIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowLeftIconSolid as ArrowLeftIconSolidVellum } from "../static/vellum/a.js";
import { ArrowLeftIconSemibold as ArrowLeftIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowLeftIconRegularChisel,
  },
  "classic": {
    "light": ArrowLeftIconLightClassic,
    "regular": ArrowLeftIconRegularClassic,
    "solid": ArrowLeftIconSolidClassic,
    "thin": ArrowLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftIconDefaultDuotone,
    "light": ArrowLeftIconLightDuotone,
    "regular": ArrowLeftIconRegularDuotone,
    "thin": ArrowLeftIconThinDuotone,
  },
  "etch": {
    "solid": ArrowLeftIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowLeftIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowLeftIconDuoRegularJelly,
    "fill-regular": ArrowLeftIconFillRegularJelly,
    "regular": ArrowLeftIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowLeftIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowLeftIconDuoSolidNotdog,
    "solid": ArrowLeftIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowLeftIconRegularPixel,
  },
  "sharp": {
    "light": ArrowLeftIconLightSharp,
    "regular": ArrowLeftIconRegularSharp,
    "solid": ArrowLeftIconSolidSharp,
    "thin": ArrowLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftIconLightSharpDuotone,
    "regular": ArrowLeftIconRegularSharpDuotone,
    "solid": ArrowLeftIconSolidSharpDuotone,
    "thin": ArrowLeftIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowLeftIconDuoRegularSlab,
    "press-duo-regular": ArrowLeftIconPressDuoRegularSlab,
    "press-regular": ArrowLeftIconPressRegularSlab,
    "regular": ArrowLeftIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowLeftIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowLeftIconDuoSemiboldUtility,
    "fill-semibold": ArrowLeftIconFillSemiboldUtility,
    "semibold": ArrowLeftIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowLeftIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowLeftIconSemiboldWhiteboard,
  },
};

export const ArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
