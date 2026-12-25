import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FontIconRegular as FontIconRegularChisel } from "../static/chisel/f.js";
import { FontIconLight as FontIconLightClassic, FontIconRegular as FontIconRegularClassic, FontIconSolid as FontIconSolidClassic, FontIconThin as FontIconThinClassic } from "../static/classic/f.js";
import { FontIconLight as FontIconLightDuotone, FontIconRegular as FontIconRegularDuotone, FontIconThin as FontIconThinDuotone } from "../static/duotone/f.js";
import { FontIconSolid as FontIconSolidEtch } from "../static/etch/f.js";
import { FontIconThin as FontIconThinGraphite } from "../static/graphite/f.js";
import { FontIconDuoRegular as FontIconDuoRegularJelly, FontIconFillRegular as FontIconFillRegularJelly, FontIconRegular as FontIconRegularJelly } from "../static/jelly/f.js";
import { FontIconSolid as FontIconSolidMosaic } from "../static/mosaic/f.js";
import { FontIconDuoSolid as FontIconDuoSolidNotdog, FontIconSolid as FontIconSolidNotdog } from "../static/notdog/f.js";
import { FontIconRegular as FontIconRegularPixel } from "../static/pixel/f.js";
import { FontIconLight as FontIconLightSharp, FontIconRegular as FontIconRegularSharp, FontIconSolid as FontIconSolidSharp, FontIconThin as FontIconThinSharp } from "../static/sharp/f.js";
import { FontIconLight as FontIconLightSharpDuotone, FontIconRegular as FontIconRegularSharpDuotone, FontIconThin as FontIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FontIconDuoRegular as FontIconDuoRegularSlab, FontIconPressDuoRegular as FontIconPressDuoRegularSlab, FontIconPressRegular as FontIconPressRegularSlab, FontIconRegular as FontIconRegularSlab } from "../static/slab/f.js";
import { FontIconLight as FontIconLightThumbprint } from "../static/thumbprint/f.js";
import { FontIconDuoSemibold as FontIconDuoSemiboldUtility, FontIconFillSemibold as FontIconFillSemiboldUtility, FontIconSemibold as FontIconSemiboldUtility } from "../static/utility/f.js";
import { FontIconSolid as FontIconSolidVellum } from "../static/vellum/f.js";
import { FontIconSemibold as FontIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FontIconRegularChisel,
  },
  "classic": {
    "light": FontIconLightClassic,
    "regular": FontIconRegularClassic,
    "solid": FontIconSolidClassic,
    "thin": FontIconThinClassic,
  },
  "duotone": {
    "light": FontIconLightDuotone,
    "regular": FontIconRegularDuotone,
    "thin": FontIconThinDuotone,
  },
  "etch": {
    "solid": FontIconSolidEtch,
  },
  "graphite": {
    "thin": FontIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FontIconDuoRegularJelly,
    "fill-regular": FontIconFillRegularJelly,
    "regular": FontIconRegularJelly,
  },
  "mosaic": {
    "solid": FontIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FontIconDuoSolidNotdog,
    "solid": FontIconSolidNotdog,
  },
  "pixel": {
    "regular": FontIconRegularPixel,
  },
  "sharp": {
    "light": FontIconLightSharp,
    "regular": FontIconRegularSharp,
    "solid": FontIconSolidSharp,
    "thin": FontIconThinSharp,
  },
  "sharp-duotone": {
    "light": FontIconLightSharpDuotone,
    "regular": FontIconRegularSharpDuotone,
    "thin": FontIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FontIconDuoRegularSlab,
    "press-duo-regular": FontIconPressDuoRegularSlab,
    "press-regular": FontIconPressRegularSlab,
    "regular": FontIconRegularSlab,
  },
  "thumbprint": {
    "light": FontIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FontIconDuoSemiboldUtility,
    "fill-semibold": FontIconFillSemiboldUtility,
    "semibold": FontIconSemiboldUtility,
  },
  "vellum": {
    "solid": FontIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FontIconSemiboldWhiteboard,
  },
};

export const FontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
