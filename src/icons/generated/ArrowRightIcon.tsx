import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightIconRegular as ArrowRightIconRegularChisel } from "../static/chisel/a.js";
import { ArrowRightIconLight as ArrowRightIconLightClassic, ArrowRightIconRegular as ArrowRightIconRegularClassic, ArrowRightIconSolid as ArrowRightIconSolidClassic, ArrowRightIconThin as ArrowRightIconThinClassic } from "../static/classic/a.js";
import { ArrowRightIconDefault as ArrowRightIconDefaultDuotone, ArrowRightIconLight as ArrowRightIconLightDuotone, ArrowRightIconRegular as ArrowRightIconRegularDuotone, ArrowRightIconThin as ArrowRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightIconSolid as ArrowRightIconSolidEtch } from "../static/etch/a.js";
import { ArrowRightIconThin as ArrowRightIconThinGraphite } from "../static/graphite/a.js";
import { ArrowRightIconDuoRegular as ArrowRightIconDuoRegularJelly, ArrowRightIconFillRegular as ArrowRightIconFillRegularJelly, ArrowRightIconRegular as ArrowRightIconRegularJelly } from "../static/jelly/a.js";
import { ArrowRightIconSolid as ArrowRightIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowRightIconDuoSolid as ArrowRightIconDuoSolidNotdog, ArrowRightIconSolid as ArrowRightIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowRightIconRegular as ArrowRightIconRegularPixel } from "../static/pixel/a.js";
import { ArrowRightIconLight as ArrowRightIconLightSharp, ArrowRightIconRegular as ArrowRightIconRegularSharp, ArrowRightIconSolid as ArrowRightIconSolidSharp, ArrowRightIconThin as ArrowRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightIconLight as ArrowRightIconLightSharpDuotone, ArrowRightIconRegular as ArrowRightIconRegularSharpDuotone, ArrowRightIconSolid as ArrowRightIconSolidSharpDuotone, ArrowRightIconThin as ArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowRightIconDuoRegular as ArrowRightIconDuoRegularSlab, ArrowRightIconPressDuoRegular as ArrowRightIconPressDuoRegularSlab, ArrowRightIconPressRegular as ArrowRightIconPressRegularSlab, ArrowRightIconRegular as ArrowRightIconRegularSlab } from "../static/slab/a.js";
import { ArrowRightIconLight as ArrowRightIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowRightIconDuoSemibold as ArrowRightIconDuoSemiboldUtility, ArrowRightIconFillSemibold as ArrowRightIconFillSemiboldUtility, ArrowRightIconSemibold as ArrowRightIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowRightIconSolid as ArrowRightIconSolidVellum } from "../static/vellum/a.js";
import { ArrowRightIconSemibold as ArrowRightIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowRightIconRegularChisel,
  },
  "classic": {
    "light": ArrowRightIconLightClassic,
    "regular": ArrowRightIconRegularClassic,
    "solid": ArrowRightIconSolidClassic,
    "thin": ArrowRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightIconDefaultDuotone,
    "light": ArrowRightIconLightDuotone,
    "regular": ArrowRightIconRegularDuotone,
    "thin": ArrowRightIconThinDuotone,
  },
  "etch": {
    "solid": ArrowRightIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowRightIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowRightIconDuoRegularJelly,
    "fill-regular": ArrowRightIconFillRegularJelly,
    "regular": ArrowRightIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowRightIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowRightIconDuoSolidNotdog,
    "solid": ArrowRightIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowRightIconRegularPixel,
  },
  "sharp": {
    "light": ArrowRightIconLightSharp,
    "regular": ArrowRightIconRegularSharp,
    "solid": ArrowRightIconSolidSharp,
    "thin": ArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightIconLightSharpDuotone,
    "regular": ArrowRightIconRegularSharpDuotone,
    "solid": ArrowRightIconSolidSharpDuotone,
    "thin": ArrowRightIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowRightIconDuoRegularSlab,
    "press-duo-regular": ArrowRightIconPressDuoRegularSlab,
    "press-regular": ArrowRightIconPressRegularSlab,
    "regular": ArrowRightIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowRightIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowRightIconDuoSemiboldUtility,
    "fill-semibold": ArrowRightIconFillSemiboldUtility,
    "semibold": ArrowRightIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowRightIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowRightIconSemiboldWhiteboard,
  },
};

export const ArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
