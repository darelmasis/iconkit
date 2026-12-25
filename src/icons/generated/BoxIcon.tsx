import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxIconRegular as BoxIconRegularChisel } from "../static/chisel/b.js";
import { BoxIconLight as BoxIconLightClassic, BoxIconRegular as BoxIconRegularClassic, BoxIconSolid as BoxIconSolidClassic, BoxIconThin as BoxIconThinClassic } from "../static/classic/b.js";
import { BoxIconDefault as BoxIconDefaultDuotone, BoxIconLight as BoxIconLightDuotone, BoxIconRegular as BoxIconRegularDuotone, BoxIconThin as BoxIconThinDuotone } from "../static/duotone/b.js";
import { BoxIconSolid as BoxIconSolidEtch } from "../static/etch/b.js";
import { BoxIconThin as BoxIconThinGraphite } from "../static/graphite/b.js";
import { BoxIconDuoRegular as BoxIconDuoRegularJelly, BoxIconFillRegular as BoxIconFillRegularJelly, BoxIconRegular as BoxIconRegularJelly } from "../static/jelly/b.js";
import { BoxIconSolid as BoxIconSolidMosaic } from "../static/mosaic/b.js";
import { BoxIconDuoSolid as BoxIconDuoSolidNotdog, BoxIconSolid as BoxIconSolidNotdog } from "../static/notdog/b.js";
import { BoxIconRegular as BoxIconRegularPixel } from "../static/pixel/b.js";
import { BoxIconLight as BoxIconLightSharp, BoxIconRegular as BoxIconRegularSharp, BoxIconSolid as BoxIconSolidSharp, BoxIconThin as BoxIconThinSharp } from "../static/sharp/b.js";
import { BoxIconLight as BoxIconLightSharpDuotone, BoxIconRegular as BoxIconRegularSharpDuotone, BoxIconSolid as BoxIconSolidSharpDuotone, BoxIconThin as BoxIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BoxIconDuoRegular as BoxIconDuoRegularSlab, BoxIconPressDuoRegular as BoxIconPressDuoRegularSlab, BoxIconPressRegular as BoxIconPressRegularSlab, BoxIconRegular as BoxIconRegularSlab } from "../static/slab/b.js";
import { BoxIconLight as BoxIconLightThumbprint } from "../static/thumbprint/b.js";
import { BoxIconDuoSemibold as BoxIconDuoSemiboldUtility, BoxIconFillSemibold as BoxIconFillSemiboldUtility, BoxIconSemibold as BoxIconSemiboldUtility } from "../static/utility/b.js";
import { BoxIconSolid as BoxIconSolidVellum } from "../static/vellum/b.js";
import { BoxIconSemibold as BoxIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BoxIconRegularChisel,
  },
  "classic": {
    "light": BoxIconLightClassic,
    "regular": BoxIconRegularClassic,
    "solid": BoxIconSolidClassic,
    "thin": BoxIconThinClassic,
  },
  "duotone": {
    "default": BoxIconDefaultDuotone,
    "light": BoxIconLightDuotone,
    "regular": BoxIconRegularDuotone,
    "thin": BoxIconThinDuotone,
  },
  "etch": {
    "solid": BoxIconSolidEtch,
  },
  "graphite": {
    "thin": BoxIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BoxIconDuoRegularJelly,
    "fill-regular": BoxIconFillRegularJelly,
    "regular": BoxIconRegularJelly,
  },
  "mosaic": {
    "solid": BoxIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BoxIconDuoSolidNotdog,
    "solid": BoxIconSolidNotdog,
  },
  "pixel": {
    "regular": BoxIconRegularPixel,
  },
  "sharp": {
    "light": BoxIconLightSharp,
    "regular": BoxIconRegularSharp,
    "solid": BoxIconSolidSharp,
    "thin": BoxIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxIconLightSharpDuotone,
    "regular": BoxIconRegularSharpDuotone,
    "solid": BoxIconSolidSharpDuotone,
    "thin": BoxIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BoxIconDuoRegularSlab,
    "press-duo-regular": BoxIconPressDuoRegularSlab,
    "press-regular": BoxIconPressRegularSlab,
    "regular": BoxIconRegularSlab,
  },
  "thumbprint": {
    "light": BoxIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BoxIconDuoSemiboldUtility,
    "fill-semibold": BoxIconFillSemiboldUtility,
    "semibold": BoxIconSemiboldUtility,
  },
  "vellum": {
    "solid": BoxIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BoxIconSemiboldWhiteboard,
  },
};

export const BoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
