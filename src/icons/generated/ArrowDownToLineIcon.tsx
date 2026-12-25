import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownToLineIconRegular as ArrowDownToLineIconRegularChisel } from "../static/chisel/a.js";
import { ArrowDownToLineIconLight as ArrowDownToLineIconLightClassic, ArrowDownToLineIconRegular as ArrowDownToLineIconRegularClassic, ArrowDownToLineIconSolid as ArrowDownToLineIconSolidClassic, ArrowDownToLineIconThin as ArrowDownToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowDownToLineIconDefault as ArrowDownToLineIconDefaultDuotone, ArrowDownToLineIconLight as ArrowDownToLineIconLightDuotone, ArrowDownToLineIconRegular as ArrowDownToLineIconRegularDuotone, ArrowDownToLineIconThin as ArrowDownToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownToLineIconSolid as ArrowDownToLineIconSolidEtch } from "../static/etch/a.js";
import { ArrowDownToLineIconThin as ArrowDownToLineIconThinGraphite } from "../static/graphite/a.js";
import { ArrowDownToLineIconDuoRegular as ArrowDownToLineIconDuoRegularJelly, ArrowDownToLineIconFillRegular as ArrowDownToLineIconFillRegularJelly, ArrowDownToLineIconRegular as ArrowDownToLineIconRegularJelly } from "../static/jelly/a.js";
import { ArrowDownToLineIconSolid as ArrowDownToLineIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowDownToLineIconDuoSolid as ArrowDownToLineIconDuoSolidNotdog, ArrowDownToLineIconSolid as ArrowDownToLineIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowDownToLineIconRegular as ArrowDownToLineIconRegularPixel } from "../static/pixel/a.js";
import { ArrowDownToLineIconLight as ArrowDownToLineIconLightSharp, ArrowDownToLineIconRegular as ArrowDownToLineIconRegularSharp, ArrowDownToLineIconSolid as ArrowDownToLineIconSolidSharp, ArrowDownToLineIconThin as ArrowDownToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownToLineIconLight as ArrowDownToLineIconLightSharpDuotone, ArrowDownToLineIconRegular as ArrowDownToLineIconRegularSharpDuotone, ArrowDownToLineIconSolid as ArrowDownToLineIconSolidSharpDuotone, ArrowDownToLineIconThin as ArrowDownToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowDownToLineIconDuoRegular as ArrowDownToLineIconDuoRegularSlab, ArrowDownToLineIconPressDuoRegular as ArrowDownToLineIconPressDuoRegularSlab, ArrowDownToLineIconPressRegular as ArrowDownToLineIconPressRegularSlab, ArrowDownToLineIconRegular as ArrowDownToLineIconRegularSlab } from "../static/slab/a.js";
import { ArrowDownToLineIconLight as ArrowDownToLineIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowDownToLineIconDuoSemibold as ArrowDownToLineIconDuoSemiboldUtility, ArrowDownToLineIconFillSemibold as ArrowDownToLineIconFillSemiboldUtility, ArrowDownToLineIconSemibold as ArrowDownToLineIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowDownToLineIconSolid as ArrowDownToLineIconSolidVellum } from "../static/vellum/a.js";
import { ArrowDownToLineIconSemibold as ArrowDownToLineIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowDownToLineIconRegularChisel,
  },
  "classic": {
    "light": ArrowDownToLineIconLightClassic,
    "regular": ArrowDownToLineIconRegularClassic,
    "solid": ArrowDownToLineIconSolidClassic,
    "thin": ArrowDownToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownToLineIconDefaultDuotone,
    "light": ArrowDownToLineIconLightDuotone,
    "regular": ArrowDownToLineIconRegularDuotone,
    "thin": ArrowDownToLineIconThinDuotone,
  },
  "etch": {
    "solid": ArrowDownToLineIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowDownToLineIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowDownToLineIconDuoRegularJelly,
    "fill-regular": ArrowDownToLineIconFillRegularJelly,
    "regular": ArrowDownToLineIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowDownToLineIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowDownToLineIconDuoSolidNotdog,
    "solid": ArrowDownToLineIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowDownToLineIconRegularPixel,
  },
  "sharp": {
    "light": ArrowDownToLineIconLightSharp,
    "regular": ArrowDownToLineIconRegularSharp,
    "solid": ArrowDownToLineIconSolidSharp,
    "thin": ArrowDownToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownToLineIconLightSharpDuotone,
    "regular": ArrowDownToLineIconRegularSharpDuotone,
    "solid": ArrowDownToLineIconSolidSharpDuotone,
    "thin": ArrowDownToLineIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowDownToLineIconDuoRegularSlab,
    "press-duo-regular": ArrowDownToLineIconPressDuoRegularSlab,
    "press-regular": ArrowDownToLineIconPressRegularSlab,
    "regular": ArrowDownToLineIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowDownToLineIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowDownToLineIconDuoSemiboldUtility,
    "fill-semibold": ArrowDownToLineIconFillSemiboldUtility,
    "semibold": ArrowDownToLineIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowDownToLineIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowDownToLineIconSemiboldWhiteboard,
  },
};

export const ArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
