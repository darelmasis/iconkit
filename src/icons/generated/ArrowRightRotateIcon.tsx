import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightRotateIconRegular as ArrowRightRotateIconRegularChisel } from "../static/chisel/a.js";
import { ArrowRightRotateIconLight as ArrowRightRotateIconLightClassic, ArrowRightRotateIconRegular as ArrowRightRotateIconRegularClassic, ArrowRightRotateIconSolid as ArrowRightRotateIconSolidClassic, ArrowRightRotateIconThin as ArrowRightRotateIconThinClassic } from "../static/classic/a.js";
import { ArrowRightRotateIconDefault as ArrowRightRotateIconDefaultDuotone, ArrowRightRotateIconLight as ArrowRightRotateIconLightDuotone, ArrowRightRotateIconRegular as ArrowRightRotateIconRegularDuotone, ArrowRightRotateIconThin as ArrowRightRotateIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightRotateIconSolid as ArrowRightRotateIconSolidEtch } from "../static/etch/a.js";
import { ArrowRightRotateIconThin as ArrowRightRotateIconThinGraphite } from "../static/graphite/a.js";
import { ArrowRightRotateIconDuoRegular as ArrowRightRotateIconDuoRegularJelly, ArrowRightRotateIconFillRegular as ArrowRightRotateIconFillRegularJelly, ArrowRightRotateIconRegular as ArrowRightRotateIconRegularJelly } from "../static/jelly/a.js";
import { ArrowRightRotateIconSolid as ArrowRightRotateIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowRightRotateIconDuoSolid as ArrowRightRotateIconDuoSolidNotdog, ArrowRightRotateIconSolid as ArrowRightRotateIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowRightRotateIconRegular as ArrowRightRotateIconRegularPixel } from "../static/pixel/a.js";
import { ArrowRightRotateIconLight as ArrowRightRotateIconLightSharp, ArrowRightRotateIconRegular as ArrowRightRotateIconRegularSharp, ArrowRightRotateIconSolid as ArrowRightRotateIconSolidSharp, ArrowRightRotateIconThin as ArrowRightRotateIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightRotateIconLight as ArrowRightRotateIconLightSharpDuotone, ArrowRightRotateIconRegular as ArrowRightRotateIconRegularSharpDuotone, ArrowRightRotateIconSolid as ArrowRightRotateIconSolidSharpDuotone, ArrowRightRotateIconThin as ArrowRightRotateIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowRightRotateIconDuoRegular as ArrowRightRotateIconDuoRegularSlab, ArrowRightRotateIconPressDuoRegular as ArrowRightRotateIconPressDuoRegularSlab, ArrowRightRotateIconPressRegular as ArrowRightRotateIconPressRegularSlab, ArrowRightRotateIconRegular as ArrowRightRotateIconRegularSlab } from "../static/slab/a.js";
import { ArrowRightRotateIconLight as ArrowRightRotateIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowRightRotateIconDuoSemibold as ArrowRightRotateIconDuoSemiboldUtility, ArrowRightRotateIconFillSemibold as ArrowRightRotateIconFillSemiboldUtility, ArrowRightRotateIconSemibold as ArrowRightRotateIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowRightRotateIconSolid as ArrowRightRotateIconSolidVellum } from "../static/vellum/a.js";
import { ArrowRightRotateIconSemibold as ArrowRightRotateIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowRightRotateIconRegularChisel,
  },
  "classic": {
    "light": ArrowRightRotateIconLightClassic,
    "regular": ArrowRightRotateIconRegularClassic,
    "solid": ArrowRightRotateIconSolidClassic,
    "thin": ArrowRightRotateIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightRotateIconDefaultDuotone,
    "light": ArrowRightRotateIconLightDuotone,
    "regular": ArrowRightRotateIconRegularDuotone,
    "thin": ArrowRightRotateIconThinDuotone,
  },
  "etch": {
    "solid": ArrowRightRotateIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowRightRotateIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowRightRotateIconDuoRegularJelly,
    "fill-regular": ArrowRightRotateIconFillRegularJelly,
    "regular": ArrowRightRotateIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowRightRotateIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowRightRotateIconDuoSolidNotdog,
    "solid": ArrowRightRotateIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowRightRotateIconRegularPixel,
  },
  "sharp": {
    "light": ArrowRightRotateIconLightSharp,
    "regular": ArrowRightRotateIconRegularSharp,
    "solid": ArrowRightRotateIconSolidSharp,
    "thin": ArrowRightRotateIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightRotateIconLightSharpDuotone,
    "regular": ArrowRightRotateIconRegularSharpDuotone,
    "solid": ArrowRightRotateIconSolidSharpDuotone,
    "thin": ArrowRightRotateIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowRightRotateIconDuoRegularSlab,
    "press-duo-regular": ArrowRightRotateIconPressDuoRegularSlab,
    "press-regular": ArrowRightRotateIconPressRegularSlab,
    "regular": ArrowRightRotateIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowRightRotateIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowRightRotateIconDuoSemiboldUtility,
    "fill-semibold": ArrowRightRotateIconFillSemiboldUtility,
    "semibold": ArrowRightRotateIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowRightRotateIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowRightRotateIconSemiboldWhiteboard,
  },
};

export const ArrowRightRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
