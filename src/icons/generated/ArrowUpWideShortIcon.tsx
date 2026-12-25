import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpWideShortIconRegular as ArrowUpWideShortIconRegularChisel } from "../static/chisel/a.js";
import { ArrowUpWideShortIconLight as ArrowUpWideShortIconLightClassic, ArrowUpWideShortIconRegular as ArrowUpWideShortIconRegularClassic, ArrowUpWideShortIconSolid as ArrowUpWideShortIconSolidClassic, ArrowUpWideShortIconThin as ArrowUpWideShortIconThinClassic } from "../static/classic/a.js";
import { ArrowUpWideShortIconDefault as ArrowUpWideShortIconDefaultDuotone, ArrowUpWideShortIconLight as ArrowUpWideShortIconLightDuotone, ArrowUpWideShortIconRegular as ArrowUpWideShortIconRegularDuotone, ArrowUpWideShortIconThin as ArrowUpWideShortIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpWideShortIconSolid as ArrowUpWideShortIconSolidEtch } from "../static/etch/a.js";
import { ArrowUpWideShortIconThin as ArrowUpWideShortIconThinGraphite } from "../static/graphite/a.js";
import { ArrowUpWideShortIconDuoRegular as ArrowUpWideShortIconDuoRegularJelly, ArrowUpWideShortIconFillRegular as ArrowUpWideShortIconFillRegularJelly, ArrowUpWideShortIconRegular as ArrowUpWideShortIconRegularJelly } from "../static/jelly/a.js";
import { ArrowUpWideShortIconSolid as ArrowUpWideShortIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowUpWideShortIconDuoSolid as ArrowUpWideShortIconDuoSolidNotdog, ArrowUpWideShortIconSolid as ArrowUpWideShortIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowUpWideShortIconRegular as ArrowUpWideShortIconRegularPixel } from "../static/pixel/a.js";
import { ArrowUpWideShortIconLight as ArrowUpWideShortIconLightSharp, ArrowUpWideShortIconRegular as ArrowUpWideShortIconRegularSharp, ArrowUpWideShortIconSolid as ArrowUpWideShortIconSolidSharp, ArrowUpWideShortIconThin as ArrowUpWideShortIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpWideShortIconLight as ArrowUpWideShortIconLightSharpDuotone, ArrowUpWideShortIconRegular as ArrowUpWideShortIconRegularSharpDuotone, ArrowUpWideShortIconSolid as ArrowUpWideShortIconSolidSharpDuotone, ArrowUpWideShortIconThin as ArrowUpWideShortIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowUpWideShortIconDuoRegular as ArrowUpWideShortIconDuoRegularSlab, ArrowUpWideShortIconPressDuoRegular as ArrowUpWideShortIconPressDuoRegularSlab, ArrowUpWideShortIconPressRegular as ArrowUpWideShortIconPressRegularSlab, ArrowUpWideShortIconRegular as ArrowUpWideShortIconRegularSlab } from "../static/slab/a.js";
import { ArrowUpWideShortIconLight as ArrowUpWideShortIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowUpWideShortIconDuoSemibold as ArrowUpWideShortIconDuoSemiboldUtility, ArrowUpWideShortIconFillSemibold as ArrowUpWideShortIconFillSemiboldUtility, ArrowUpWideShortIconSemibold as ArrowUpWideShortIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowUpWideShortIconSolid as ArrowUpWideShortIconSolidVellum } from "../static/vellum/a.js";
import { ArrowUpWideShortIconSemibold as ArrowUpWideShortIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowUpWideShortIconRegularChisel,
  },
  "classic": {
    "light": ArrowUpWideShortIconLightClassic,
    "regular": ArrowUpWideShortIconRegularClassic,
    "solid": ArrowUpWideShortIconSolidClassic,
    "thin": ArrowUpWideShortIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpWideShortIconDefaultDuotone,
    "light": ArrowUpWideShortIconLightDuotone,
    "regular": ArrowUpWideShortIconRegularDuotone,
    "thin": ArrowUpWideShortIconThinDuotone,
  },
  "etch": {
    "solid": ArrowUpWideShortIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowUpWideShortIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowUpWideShortIconDuoRegularJelly,
    "fill-regular": ArrowUpWideShortIconFillRegularJelly,
    "regular": ArrowUpWideShortIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowUpWideShortIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowUpWideShortIconDuoSolidNotdog,
    "solid": ArrowUpWideShortIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowUpWideShortIconRegularPixel,
  },
  "sharp": {
    "light": ArrowUpWideShortIconLightSharp,
    "regular": ArrowUpWideShortIconRegularSharp,
    "solid": ArrowUpWideShortIconSolidSharp,
    "thin": ArrowUpWideShortIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpWideShortIconLightSharpDuotone,
    "regular": ArrowUpWideShortIconRegularSharpDuotone,
    "solid": ArrowUpWideShortIconSolidSharpDuotone,
    "thin": ArrowUpWideShortIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowUpWideShortIconDuoRegularSlab,
    "press-duo-regular": ArrowUpWideShortIconPressDuoRegularSlab,
    "press-regular": ArrowUpWideShortIconPressRegularSlab,
    "regular": ArrowUpWideShortIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowUpWideShortIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowUpWideShortIconDuoSemiboldUtility,
    "fill-semibold": ArrowUpWideShortIconFillSemiboldUtility,
    "semibold": ArrowUpWideShortIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowUpWideShortIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowUpWideShortIconSemiboldWhiteboard,
  },
};

export const ArrowUpWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
