import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FireIconRegular as FireIconRegularChisel } from "../static/chisel/f.js";
import { FireIconLight as FireIconLightClassic, FireIconRegular as FireIconRegularClassic, FireIconSolid as FireIconSolidClassic, FireIconThin as FireIconThinClassic } from "../static/classic/f.js";
import { FireIconDefault as FireIconDefaultDuotone, FireIconLight as FireIconLightDuotone, FireIconRegular as FireIconRegularDuotone, FireIconThin as FireIconThinDuotone } from "../static/duotone/f.js";
import { FireIconSolid as FireIconSolidEtch } from "../static/etch/f.js";
import { FireIconThin as FireIconThinGraphite } from "../static/graphite/f.js";
import { FireIconDuoRegular as FireIconDuoRegularJelly, FireIconFillRegular as FireIconFillRegularJelly, FireIconRegular as FireIconRegularJelly } from "../static/jelly/f.js";
import { FireIconSolid as FireIconSolidMosaic } from "../static/mosaic/f.js";
import { FireIconDuoSolid as FireIconDuoSolidNotdog, FireIconSolid as FireIconSolidNotdog } from "../static/notdog/f.js";
import { FireIconRegular as FireIconRegularPixel } from "../static/pixel/f.js";
import { FireIconLight as FireIconLightSharp, FireIconRegular as FireIconRegularSharp, FireIconSolid as FireIconSolidSharp, FireIconThin as FireIconThinSharp } from "../static/sharp/f.js";
import { FireIconLight as FireIconLightSharpDuotone, FireIconRegular as FireIconRegularSharpDuotone, FireIconSolid as FireIconSolidSharpDuotone, FireIconThin as FireIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FireIconDuoRegular as FireIconDuoRegularSlab, FireIconPressDuoRegular as FireIconPressDuoRegularSlab, FireIconPressRegular as FireIconPressRegularSlab, FireIconRegular as FireIconRegularSlab } from "../static/slab/f.js";
import { FireIconLight as FireIconLightThumbprint } from "../static/thumbprint/f.js";
import { FireIconDuoSemibold as FireIconDuoSemiboldUtility, FireIconFillSemibold as FireIconFillSemiboldUtility, FireIconSemibold as FireIconSemiboldUtility } from "../static/utility/f.js";
import { FireIconSolid as FireIconSolidVellum } from "../static/vellum/f.js";
import { FireIconSemibold as FireIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FireIconRegularChisel,
  },
  "classic": {
    "light": FireIconLightClassic,
    "regular": FireIconRegularClassic,
    "solid": FireIconSolidClassic,
    "thin": FireIconThinClassic,
  },
  "duotone": {
    "default": FireIconDefaultDuotone,
    "light": FireIconLightDuotone,
    "regular": FireIconRegularDuotone,
    "thin": FireIconThinDuotone,
  },
  "etch": {
    "solid": FireIconSolidEtch,
  },
  "graphite": {
    "thin": FireIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FireIconDuoRegularJelly,
    "fill-regular": FireIconFillRegularJelly,
    "regular": FireIconRegularJelly,
  },
  "mosaic": {
    "solid": FireIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FireIconDuoSolidNotdog,
    "solid": FireIconSolidNotdog,
  },
  "pixel": {
    "regular": FireIconRegularPixel,
  },
  "sharp": {
    "light": FireIconLightSharp,
    "regular": FireIconRegularSharp,
    "solid": FireIconSolidSharp,
    "thin": FireIconThinSharp,
  },
  "sharp-duotone": {
    "light": FireIconLightSharpDuotone,
    "regular": FireIconRegularSharpDuotone,
    "solid": FireIconSolidSharpDuotone,
    "thin": FireIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FireIconDuoRegularSlab,
    "press-duo-regular": FireIconPressDuoRegularSlab,
    "press-regular": FireIconPressRegularSlab,
    "regular": FireIconRegularSlab,
  },
  "thumbprint": {
    "light": FireIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FireIconDuoSemiboldUtility,
    "fill-semibold": FireIconFillSemiboldUtility,
    "semibold": FireIconSemiboldUtility,
  },
  "vellum": {
    "solid": FireIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FireIconSemiboldWhiteboard,
  },
};

export const FireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
