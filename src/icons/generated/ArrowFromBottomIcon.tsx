import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowFromBottomIconRegular as ArrowFromBottomIconRegularChisel } from "../static/chisel/a.js";
import { ArrowFromBottomIconLight as ArrowFromBottomIconLightClassic, ArrowFromBottomIconRegular as ArrowFromBottomIconRegularClassic, ArrowFromBottomIconSolid as ArrowFromBottomIconSolidClassic, ArrowFromBottomIconThin as ArrowFromBottomIconThinClassic } from "../static/classic/a.js";
import { ArrowFromBottomIconDefault as ArrowFromBottomIconDefaultDuotone, ArrowFromBottomIconLight as ArrowFromBottomIconLightDuotone, ArrowFromBottomIconRegular as ArrowFromBottomIconRegularDuotone, ArrowFromBottomIconThin as ArrowFromBottomIconThinDuotone } from "../static/duotone/a.js";
import { ArrowFromBottomIconSolid as ArrowFromBottomIconSolidEtch } from "../static/etch/a.js";
import { ArrowFromBottomIconThin as ArrowFromBottomIconThinGraphite } from "../static/graphite/a.js";
import { ArrowFromBottomIconDuoRegular as ArrowFromBottomIconDuoRegularJelly, ArrowFromBottomIconFillRegular as ArrowFromBottomIconFillRegularJelly, ArrowFromBottomIconRegular as ArrowFromBottomIconRegularJelly } from "../static/jelly/a.js";
import { ArrowFromBottomIconSolid as ArrowFromBottomIconSolidMosaic } from "../static/mosaic/a.js";
import { ArrowFromBottomIconDuoSolid as ArrowFromBottomIconDuoSolidNotdog, ArrowFromBottomIconSolid as ArrowFromBottomIconSolidNotdog } from "../static/notdog/a.js";
import { ArrowFromBottomIconRegular as ArrowFromBottomIconRegularPixel } from "../static/pixel/a.js";
import { ArrowFromBottomIconLight as ArrowFromBottomIconLightSharp, ArrowFromBottomIconRegular as ArrowFromBottomIconRegularSharp, ArrowFromBottomIconSolid as ArrowFromBottomIconSolidSharp, ArrowFromBottomIconThin as ArrowFromBottomIconThinSharp } from "../static/sharp/a.js";
import { ArrowFromBottomIconLight as ArrowFromBottomIconLightSharpDuotone, ArrowFromBottomIconRegular as ArrowFromBottomIconRegularSharpDuotone, ArrowFromBottomIconSolid as ArrowFromBottomIconSolidSharpDuotone, ArrowFromBottomIconThin as ArrowFromBottomIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowFromBottomIconDuoRegular as ArrowFromBottomIconDuoRegularSlab, ArrowFromBottomIconPressDuoRegular as ArrowFromBottomIconPressDuoRegularSlab, ArrowFromBottomIconPressRegular as ArrowFromBottomIconPressRegularSlab, ArrowFromBottomIconRegular as ArrowFromBottomIconRegularSlab } from "../static/slab/a.js";
import { ArrowFromBottomIconLight as ArrowFromBottomIconLightThumbprint } from "../static/thumbprint/a.js";
import { ArrowFromBottomIconDuoSemibold as ArrowFromBottomIconDuoSemiboldUtility, ArrowFromBottomIconFillSemibold as ArrowFromBottomIconFillSemiboldUtility, ArrowFromBottomIconSemibold as ArrowFromBottomIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowFromBottomIconSolid as ArrowFromBottomIconSolidVellum } from "../static/vellum/a.js";
import { ArrowFromBottomIconSemibold as ArrowFromBottomIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ArrowFromBottomIconRegularChisel,
  },
  "classic": {
    "light": ArrowFromBottomIconLightClassic,
    "regular": ArrowFromBottomIconRegularClassic,
    "solid": ArrowFromBottomIconSolidClassic,
    "thin": ArrowFromBottomIconThinClassic,
  },
  "duotone": {
    "default": ArrowFromBottomIconDefaultDuotone,
    "light": ArrowFromBottomIconLightDuotone,
    "regular": ArrowFromBottomIconRegularDuotone,
    "thin": ArrowFromBottomIconThinDuotone,
  },
  "etch": {
    "solid": ArrowFromBottomIconSolidEtch,
  },
  "graphite": {
    "thin": ArrowFromBottomIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ArrowFromBottomIconDuoRegularJelly,
    "fill-regular": ArrowFromBottomIconFillRegularJelly,
    "regular": ArrowFromBottomIconRegularJelly,
  },
  "mosaic": {
    "solid": ArrowFromBottomIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ArrowFromBottomIconDuoSolidNotdog,
    "solid": ArrowFromBottomIconSolidNotdog,
  },
  "pixel": {
    "regular": ArrowFromBottomIconRegularPixel,
  },
  "sharp": {
    "light": ArrowFromBottomIconLightSharp,
    "regular": ArrowFromBottomIconRegularSharp,
    "solid": ArrowFromBottomIconSolidSharp,
    "thin": ArrowFromBottomIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowFromBottomIconLightSharpDuotone,
    "regular": ArrowFromBottomIconRegularSharpDuotone,
    "solid": ArrowFromBottomIconSolidSharpDuotone,
    "thin": ArrowFromBottomIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ArrowFromBottomIconDuoRegularSlab,
    "press-duo-regular": ArrowFromBottomIconPressDuoRegularSlab,
    "press-regular": ArrowFromBottomIconPressRegularSlab,
    "regular": ArrowFromBottomIconRegularSlab,
  },
  "thumbprint": {
    "light": ArrowFromBottomIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ArrowFromBottomIconDuoSemiboldUtility,
    "fill-semibold": ArrowFromBottomIconFillSemiboldUtility,
    "semibold": ArrowFromBottomIconSemiboldUtility,
  },
  "vellum": {
    "solid": ArrowFromBottomIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ArrowFromBottomIconSemiboldWhiteboard,
  },
};

export const ArrowFromBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
