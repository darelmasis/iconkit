import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HomeIconRegular as HomeIconRegularChisel } from "../static/chisel/h.js";
import { HomeIconLight as HomeIconLightClassic, HomeIconRegular as HomeIconRegularClassic, HomeIconSolid as HomeIconSolidClassic, HomeIconThin as HomeIconThinClassic } from "../static/classic/h.js";
import { HomeIconDefault as HomeIconDefaultDuotone, HomeIconLight as HomeIconLightDuotone, HomeIconRegular as HomeIconRegularDuotone, HomeIconThin as HomeIconThinDuotone } from "../static/duotone/h.js";
import { HomeIconSolid as HomeIconSolidEtch } from "../static/etch/h.js";
import { HomeIconThin as HomeIconThinGraphite } from "../static/graphite/h.js";
import { HomeIconDuoRegular as HomeIconDuoRegularJelly, HomeIconFillRegular as HomeIconFillRegularJelly, HomeIconRegular as HomeIconRegularJelly } from "../static/jelly/h.js";
import { HomeIconSolid as HomeIconSolidMosaic } from "../static/mosaic/h.js";
import { HomeIconDuoSolid as HomeIconDuoSolidNotdog, HomeIconSolid as HomeIconSolidNotdog } from "../static/notdog/h.js";
import { HomeIconRegular as HomeIconRegularPixel } from "../static/pixel/h.js";
import { HomeIconLight as HomeIconLightSharp, HomeIconRegular as HomeIconRegularSharp, HomeIconSolid as HomeIconSolidSharp, HomeIconThin as HomeIconThinSharp } from "../static/sharp/h.js";
import { HomeIconLight as HomeIconLightSharpDuotone, HomeIconRegular as HomeIconRegularSharpDuotone, HomeIconSolid as HomeIconSolidSharpDuotone, HomeIconThin as HomeIconThinSharpDuotone } from "../static/sharp-duotone/h.js";
import { HomeIconDuoRegular as HomeIconDuoRegularSlab, HomeIconPressDuoRegular as HomeIconPressDuoRegularSlab, HomeIconPressRegular as HomeIconPressRegularSlab, HomeIconRegular as HomeIconRegularSlab } from "../static/slab/h.js";
import { HomeIconLight as HomeIconLightThumbprint } from "../static/thumbprint/h.js";
import { HomeIconDuoSemibold as HomeIconDuoSemiboldUtility, HomeIconFillSemibold as HomeIconFillSemiboldUtility, HomeIconSemibold as HomeIconSemiboldUtility } from "../static/utility/h.js";
import { HomeIconSolid as HomeIconSolidVellum } from "../static/vellum/h.js";
import { HomeIconSemibold as HomeIconSemiboldWhiteboard } from "../static/whiteboard/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": HomeIconRegularChisel,
  },
  "classic": {
    "light": HomeIconLightClassic,
    "regular": HomeIconRegularClassic,
    "solid": HomeIconSolidClassic,
    "thin": HomeIconThinClassic,
  },
  "duotone": {
    "default": HomeIconDefaultDuotone,
    "light": HomeIconLightDuotone,
    "regular": HomeIconRegularDuotone,
    "thin": HomeIconThinDuotone,
  },
  "etch": {
    "solid": HomeIconSolidEtch,
  },
  "graphite": {
    "thin": HomeIconThinGraphite,
  },
  "jelly": {
    "duo-regular": HomeIconDuoRegularJelly,
    "fill-regular": HomeIconFillRegularJelly,
    "regular": HomeIconRegularJelly,
  },
  "mosaic": {
    "solid": HomeIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": HomeIconDuoSolidNotdog,
    "solid": HomeIconSolidNotdog,
  },
  "pixel": {
    "regular": HomeIconRegularPixel,
  },
  "sharp": {
    "light": HomeIconLightSharp,
    "regular": HomeIconRegularSharp,
    "solid": HomeIconSolidSharp,
    "thin": HomeIconThinSharp,
  },
  "sharp-duotone": {
    "light": HomeIconLightSharpDuotone,
    "regular": HomeIconRegularSharpDuotone,
    "solid": HomeIconSolidSharpDuotone,
    "thin": HomeIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": HomeIconDuoRegularSlab,
    "press-duo-regular": HomeIconPressDuoRegularSlab,
    "press-regular": HomeIconPressRegularSlab,
    "regular": HomeIconRegularSlab,
  },
  "thumbprint": {
    "light": HomeIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": HomeIconDuoSemiboldUtility,
    "fill-semibold": HomeIconFillSemiboldUtility,
    "semibold": HomeIconSemiboldUtility,
  },
  "vellum": {
    "solid": HomeIconSolidVellum,
  },
  "whiteboard": {
    "semibold": HomeIconSemiboldWhiteboard,
  },
};

export const HomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
