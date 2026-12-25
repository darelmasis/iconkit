import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlowerIconRegular as FlowerIconRegularChisel } from "../static/chisel/f.js";
import { FlowerIconLight as FlowerIconLightClassic, FlowerIconRegular as FlowerIconRegularClassic, FlowerIconSolid as FlowerIconSolidClassic, FlowerIconThin as FlowerIconThinClassic } from "../static/classic/f.js";
import { FlowerIconDefault as FlowerIconDefaultDuotone, FlowerIconLight as FlowerIconLightDuotone, FlowerIconRegular as FlowerIconRegularDuotone, FlowerIconThin as FlowerIconThinDuotone } from "../static/duotone/f.js";
import { FlowerIconSolid as FlowerIconSolidEtch } from "../static/etch/f.js";
import { FlowerIconThin as FlowerIconThinGraphite } from "../static/graphite/f.js";
import { FlowerIconDuoRegular as FlowerIconDuoRegularJelly, FlowerIconFillRegular as FlowerIconFillRegularJelly, FlowerIconRegular as FlowerIconRegularJelly } from "../static/jelly/f.js";
import { FlowerIconSolid as FlowerIconSolidMosaic } from "../static/mosaic/f.js";
import { FlowerIconDuoSolid as FlowerIconDuoSolidNotdog, FlowerIconSolid as FlowerIconSolidNotdog } from "../static/notdog/f.js";
import { FlowerIconRegular as FlowerIconRegularPixel } from "../static/pixel/f.js";
import { FlowerIconLight as FlowerIconLightSharp, FlowerIconRegular as FlowerIconRegularSharp, FlowerIconSolid as FlowerIconSolidSharp, FlowerIconThin as FlowerIconThinSharp } from "../static/sharp/f.js";
import { FlowerIconLight as FlowerIconLightSharpDuotone, FlowerIconRegular as FlowerIconRegularSharpDuotone, FlowerIconSolid as FlowerIconSolidSharpDuotone, FlowerIconThin as FlowerIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FlowerIconDuoRegular as FlowerIconDuoRegularSlab, FlowerIconPressDuoRegular as FlowerIconPressDuoRegularSlab, FlowerIconPressRegular as FlowerIconPressRegularSlab, FlowerIconRegular as FlowerIconRegularSlab } from "../static/slab/f.js";
import { FlowerIconLight as FlowerIconLightThumbprint } from "../static/thumbprint/f.js";
import { FlowerIconDuoSemibold as FlowerIconDuoSemiboldUtility, FlowerIconFillSemibold as FlowerIconFillSemiboldUtility, FlowerIconSemibold as FlowerIconSemiboldUtility } from "../static/utility/f.js";
import { FlowerIconSolid as FlowerIconSolidVellum } from "../static/vellum/f.js";
import { FlowerIconSemibold as FlowerIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FlowerIconRegularChisel,
  },
  "classic": {
    "light": FlowerIconLightClassic,
    "regular": FlowerIconRegularClassic,
    "solid": FlowerIconSolidClassic,
    "thin": FlowerIconThinClassic,
  },
  "duotone": {
    "default": FlowerIconDefaultDuotone,
    "light": FlowerIconLightDuotone,
    "regular": FlowerIconRegularDuotone,
    "thin": FlowerIconThinDuotone,
  },
  "etch": {
    "solid": FlowerIconSolidEtch,
  },
  "graphite": {
    "thin": FlowerIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FlowerIconDuoRegularJelly,
    "fill-regular": FlowerIconFillRegularJelly,
    "regular": FlowerIconRegularJelly,
  },
  "mosaic": {
    "solid": FlowerIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FlowerIconDuoSolidNotdog,
    "solid": FlowerIconSolidNotdog,
  },
  "pixel": {
    "regular": FlowerIconRegularPixel,
  },
  "sharp": {
    "light": FlowerIconLightSharp,
    "regular": FlowerIconRegularSharp,
    "solid": FlowerIconSolidSharp,
    "thin": FlowerIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlowerIconLightSharpDuotone,
    "regular": FlowerIconRegularSharpDuotone,
    "solid": FlowerIconSolidSharpDuotone,
    "thin": FlowerIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FlowerIconDuoRegularSlab,
    "press-duo-regular": FlowerIconPressDuoRegularSlab,
    "press-regular": FlowerIconPressRegularSlab,
    "regular": FlowerIconRegularSlab,
  },
  "thumbprint": {
    "light": FlowerIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FlowerIconDuoSemiboldUtility,
    "fill-semibold": FlowerIconFillSemiboldUtility,
    "semibold": FlowerIconSemiboldUtility,
  },
  "vellum": {
    "solid": FlowerIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FlowerIconSemiboldWhiteboard,
  },
};

export const FlowerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
