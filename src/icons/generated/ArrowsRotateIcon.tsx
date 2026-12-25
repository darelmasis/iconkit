import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsRotateIconRegular as ArrowsRotateIconRegularChisel } from "../static/chisel/a.js";
import { ArrowsRotateIconLight as ArrowsRotateIconLightClassic, ArrowsRotateIconRegular as ArrowsRotateIconRegularClassic, ArrowsRotateIconSolid as ArrowsRotateIconSolidClassic, ArrowsRotateIconThin as ArrowsRotateIconThinClassic } from "../static/classic/a.js";
import { ArrowsRotateIconDefault as ArrowsRotateIconDefaultDuotone, ArrowsRotateIconLight as ArrowsRotateIconLightDuotone, ArrowsRotateIconRegular as ArrowsRotateIconRegularDuotone, ArrowsRotateIconThin as ArrowsRotateIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsRotateIconSolid as ArrowsRotateIconSolidEtch } from "../static/etch/a.js";
import { ArrowsRotateIconThin as ArrowsRotateIconThinGraphite } from "../static/graphite/a.js";
import { ArrowsRotateIconDuoRegular as ArrowsRotateIconDuoRegularJelly, ArrowsRotateIconFillRegular as ArrowsRotateIconFillRegularJelly, ArrowsRotateIconRegular as ArrowsRotateIconRegularJelly } from "../static/jelly/a.js";
import { ArrowsRotateIconSolid as ArrowsRotateIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowsRotateIconDuoSolid as ArrowsRotateIconDuoSolidNotdog, ArrowsRotateIconSolid as ArrowsRotateIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowsRotateIconRegular as ArrowsRotateIconRegularPixel } from "../static/pixel/a.js";
import { ArrowsRotateIconLight as ArrowsRotateIconLightSharp, ArrowsRotateIconRegular as ArrowsRotateIconRegularSharp, ArrowsRotateIconSolid as ArrowsRotateIconSolidSharp, ArrowsRotateIconThin as ArrowsRotateIconThinSharp } from "../static/sharp/a.js";
import { ArrowsRotateIconLight as ArrowsRotateIconLightSharpDuotone, ArrowsRotateIconRegular as ArrowsRotateIconRegularSharpDuotone, ArrowsRotateIconSolid as ArrowsRotateIconSolidSharpDuotone, ArrowsRotateIconThin as ArrowsRotateIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowsRotateIconDuoRegular as ArrowsRotateIconDuoRegularSlab, ArrowsRotateIconPressDuoRegular as ArrowsRotateIconPressDuoRegularSlab, ArrowsRotateIconPressRegular as ArrowsRotateIconPressRegularSlab, ArrowsRotateIconRegular as ArrowsRotateIconRegularSlab } from "../static/slab/a.js";
import { ArrowsRotateIconLight as ArrowsRotateIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowsRotateIconDuoSemibold as ArrowsRotateIconDuoSemiboldUtility, ArrowsRotateIconFillSemibold as ArrowsRotateIconFillSemiboldUtility, ArrowsRotateIconSemibold as ArrowsRotateIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowsRotateIconSolid as ArrowsRotateIconSolidVellum } from "../static/vellum/a.js";
import { ArrowsRotateIconSemibold as ArrowsRotateIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowsRotateIconRegularChisel,
  },
  "classic": {
    "light": ArrowsRotateIconLightClassic,
    "regular": ArrowsRotateIconRegularClassic,
    "solid": ArrowsRotateIconSolidClassic,
    "thin": ArrowsRotateIconThinClassic,
  },
  "duotone": {
    "default": ArrowsRotateIconDefaultDuotone,
    "light": ArrowsRotateIconLightDuotone,
    "regular": ArrowsRotateIconRegularDuotone,
    "thin": ArrowsRotateIconThinDuotone,
  },
  "etch": {
    "solid": ArrowsRotateIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowsRotateIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowsRotateIconDuoRegularJelly,
    "fill-regular": ArrowsRotateIconFillRegularJelly,
    "regular": ArrowsRotateIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowsRotateIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowsRotateIconDuoSolidNotdog,
    "solid": ArrowsRotateIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowsRotateIconRegularPixel,
  },
  "sharp": {
    "light": ArrowsRotateIconLightSharp,
    "regular": ArrowsRotateIconRegularSharp,
    "solid": ArrowsRotateIconSolidSharp,
    "thin": ArrowsRotateIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsRotateIconLightSharpDuotone,
    "regular": ArrowsRotateIconRegularSharpDuotone,
    "solid": ArrowsRotateIconSolidSharpDuotone,
    "thin": ArrowsRotateIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowsRotateIconDuoRegularSlab,
    "press-duo-regular": ArrowsRotateIconPressDuoRegularSlab,
    "press-regular": ArrowsRotateIconPressRegularSlab,
    "regular": ArrowsRotateIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowsRotateIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowsRotateIconDuoSemiboldUtility,
    "fill-semibold": ArrowsRotateIconFillSemiboldUtility,
    "semibold": ArrowsRotateIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowsRotateIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowsRotateIconSemiboldWhiteboard,
  },
};

export const ArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
