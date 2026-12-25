import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownWideShortIconRegular as ArrowDownWideShortIconRegularChisel } from "../static/chisel/a.js";
import { ArrowDownWideShortIconLight as ArrowDownWideShortIconLightClassic, ArrowDownWideShortIconRegular as ArrowDownWideShortIconRegularClassic, ArrowDownWideShortIconSolid as ArrowDownWideShortIconSolidClassic, ArrowDownWideShortIconThin as ArrowDownWideShortIconThinClassic } from "../static/classic/a.js";
import { ArrowDownWideShortIconDefault as ArrowDownWideShortIconDefaultDuotone, ArrowDownWideShortIconLight as ArrowDownWideShortIconLightDuotone, ArrowDownWideShortIconRegular as ArrowDownWideShortIconRegularDuotone, ArrowDownWideShortIconThin as ArrowDownWideShortIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownWideShortIconSolid as ArrowDownWideShortIconSolidEtch } from "../static/etch/a.js";
import { ArrowDownWideShortIconThin as ArrowDownWideShortIconThinGraphite } from "../static/graphite/a.js";
import { ArrowDownWideShortIconDuoRegular as ArrowDownWideShortIconDuoRegularJelly, ArrowDownWideShortIconFillRegular as ArrowDownWideShortIconFillRegularJelly, ArrowDownWideShortIconRegular as ArrowDownWideShortIconRegularJelly } from "../static/jelly/a.js";
import { ArrowDownWideShortIconSolid as ArrowDownWideShortIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowDownWideShortIconDuoSolid as ArrowDownWideShortIconDuoSolidNotdog, ArrowDownWideShortIconSolid as ArrowDownWideShortIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowDownWideShortIconRegular as ArrowDownWideShortIconRegularPixel } from "../static/pixel/a.js";
import { ArrowDownWideShortIconLight as ArrowDownWideShortIconLightSharp, ArrowDownWideShortIconRegular as ArrowDownWideShortIconRegularSharp, ArrowDownWideShortIconSolid as ArrowDownWideShortIconSolidSharp, ArrowDownWideShortIconThin as ArrowDownWideShortIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownWideShortIconLight as ArrowDownWideShortIconLightSharpDuotone, ArrowDownWideShortIconRegular as ArrowDownWideShortIconRegularSharpDuotone, ArrowDownWideShortIconSolid as ArrowDownWideShortIconSolidSharpDuotone, ArrowDownWideShortIconThin as ArrowDownWideShortIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowDownWideShortIconDuoRegular as ArrowDownWideShortIconDuoRegularSlab, ArrowDownWideShortIconPressDuoRegular as ArrowDownWideShortIconPressDuoRegularSlab, ArrowDownWideShortIconPressRegular as ArrowDownWideShortIconPressRegularSlab, ArrowDownWideShortIconRegular as ArrowDownWideShortIconRegularSlab } from "../static/slab/a.js";
import { ArrowDownWideShortIconLight as ArrowDownWideShortIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowDownWideShortIconDuoSemibold as ArrowDownWideShortIconDuoSemiboldUtility, ArrowDownWideShortIconFillSemibold as ArrowDownWideShortIconFillSemiboldUtility, ArrowDownWideShortIconSemibold as ArrowDownWideShortIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowDownWideShortIconSolid as ArrowDownWideShortIconSolidVellum } from "../static/vellum/a.js";
import { ArrowDownWideShortIconSemibold as ArrowDownWideShortIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowDownWideShortIconRegularChisel,
  },
  "classic": {
    "light": ArrowDownWideShortIconLightClassic,
    "regular": ArrowDownWideShortIconRegularClassic,
    "solid": ArrowDownWideShortIconSolidClassic,
    "thin": ArrowDownWideShortIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownWideShortIconDefaultDuotone,
    "light": ArrowDownWideShortIconLightDuotone,
    "regular": ArrowDownWideShortIconRegularDuotone,
    "thin": ArrowDownWideShortIconThinDuotone,
  },
  "etch": {
    "solid": ArrowDownWideShortIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowDownWideShortIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowDownWideShortIconDuoRegularJelly,
    "fill-regular": ArrowDownWideShortIconFillRegularJelly,
    "regular": ArrowDownWideShortIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowDownWideShortIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowDownWideShortIconDuoSolidNotdog,
    "solid": ArrowDownWideShortIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowDownWideShortIconRegularPixel,
  },
  "sharp": {
    "light": ArrowDownWideShortIconLightSharp,
    "regular": ArrowDownWideShortIconRegularSharp,
    "solid": ArrowDownWideShortIconSolidSharp,
    "thin": ArrowDownWideShortIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownWideShortIconLightSharpDuotone,
    "regular": ArrowDownWideShortIconRegularSharpDuotone,
    "solid": ArrowDownWideShortIconSolidSharpDuotone,
    "thin": ArrowDownWideShortIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowDownWideShortIconDuoRegularSlab,
    "press-duo-regular": ArrowDownWideShortIconPressDuoRegularSlab,
    "press-regular": ArrowDownWideShortIconPressRegularSlab,
    "regular": ArrowDownWideShortIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowDownWideShortIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowDownWideShortIconDuoSemiboldUtility,
    "fill-semibold": ArrowDownWideShortIconFillSemiboldUtility,
    "semibold": ArrowDownWideShortIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowDownWideShortIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowDownWideShortIconSemiboldWhiteboard,
  },
};

export const ArrowDownWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
