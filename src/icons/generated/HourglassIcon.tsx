import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HourglassIconRegular as HourglassIconRegularChisel } from "../static/chisel/h.js";
import { HourglassIconLight as HourglassIconLightClassic, HourglassIconRegular as HourglassIconRegularClassic, HourglassIconSolid as HourglassIconSolidClassic, HourglassIconThin as HourglassIconThinClassic } from "../static/classic/h.js";
import { HourglassIconDefault as HourglassIconDefaultDuotone, HourglassIconLight as HourglassIconLightDuotone, HourglassIconRegular as HourglassIconRegularDuotone, HourglassIconThin as HourglassIconThinDuotone } from "../static/duotone/h.js";
import { HourglassIconSolid as HourglassIconSolidEtch } from "../static/etch/h.js";
import { HourglassIconThin as HourglassIconThinGraphite } from "../static/graphite/h.js";
import { HourglassIconDuoRegular as HourglassIconDuoRegularJelly, HourglassIconFillRegular as HourglassIconFillRegularJelly, HourglassIconRegular as HourglassIconRegularJelly } from "../static/jelly/h.js";
import { HourglassIconSolid as HourglassIconSolidMosaic } from "../static/mosaic/h.js";
import { HourglassIconDuoSolid as HourglassIconDuoSolidNotdog, HourglassIconSolid as HourglassIconSolidNotdog } from "../static/notdog/h.js";
import { HourglassIconRegular as HourglassIconRegularPixel } from "../static/pixel/h.js";
import { HourglassIconLight as HourglassIconLightSharp, HourglassIconRegular as HourglassIconRegularSharp, HourglassIconSolid as HourglassIconSolidSharp, HourglassIconThin as HourglassIconThinSharp } from "../static/sharp/h.js";
import { HourglassIconLight as HourglassIconLightSharpDuotone, HourglassIconRegular as HourglassIconRegularSharpDuotone, HourglassIconSolid as HourglassIconSolidSharpDuotone, HourglassIconThin as HourglassIconThinSharpDuotone } from "../static/sharp-duotone/h.js";
import { HourglassIconDuoRegular as HourglassIconDuoRegularSlab, HourglassIconPressDuoRegular as HourglassIconPressDuoRegularSlab, HourglassIconPressRegular as HourglassIconPressRegularSlab, HourglassIconRegular as HourglassIconRegularSlab } from "../static/slab/h.js";
import { HourglassIconLight as HourglassIconLightThumbprint } from "../static/thumbprint/h.js";
import { HourglassIconDuoSemibold as HourglassIconDuoSemiboldUtility, HourglassIconFillSemibold as HourglassIconFillSemiboldUtility, HourglassIconSemibold as HourglassIconSemiboldUtility } from "../static/utility/h.js";
import { HourglassIconSolid as HourglassIconSolidVellum } from "../static/vellum/h.js";
import { HourglassIconSemibold as HourglassIconSemiboldWhiteboard } from "../static/whiteboard/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": HourglassIconRegularChisel,
  },
  "classic": {
    "light": HourglassIconLightClassic,
    "regular": HourglassIconRegularClassic,
    "solid": HourglassIconSolidClassic,
    "thin": HourglassIconThinClassic,
  },
  "duotone": {
    "default": HourglassIconDefaultDuotone,
    "light": HourglassIconLightDuotone,
    "regular": HourglassIconRegularDuotone,
    "thin": HourglassIconThinDuotone,
  },
  "etch": {
    "solid": HourglassIconSolidEtch,
  },
  "graphite": {
    "thin": HourglassIconThinGraphite,
  },
  "jelly": {
    "duo-regular": HourglassIconDuoRegularJelly,
    "fill-regular": HourglassIconFillRegularJelly,
    "regular": HourglassIconRegularJelly,
  },
  "mosaic": {
    "solid": HourglassIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": HourglassIconDuoSolidNotdog,
    "solid": HourglassIconSolidNotdog,
  },
  "pixel": {
    "regular": HourglassIconRegularPixel,
  },
  "sharp": {
    "light": HourglassIconLightSharp,
    "regular": HourglassIconRegularSharp,
    "solid": HourglassIconSolidSharp,
    "thin": HourglassIconThinSharp,
  },
  "sharp-duotone": {
    "light": HourglassIconLightSharpDuotone,
    "regular": HourglassIconRegularSharpDuotone,
    "solid": HourglassIconSolidSharpDuotone,
    "thin": HourglassIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": HourglassIconDuoRegularSlab,
    "press-duo-regular": HourglassIconPressDuoRegularSlab,
    "press-regular": HourglassIconPressRegularSlab,
    "regular": HourglassIconRegularSlab,
  },
  "thumbprint": {
    "light": HourglassIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": HourglassIconDuoSemiboldUtility,
    "fill-semibold": HourglassIconFillSemiboldUtility,
    "semibold": HourglassIconSemiboldUtility,
  },
  "vellum": {
    "solid": HourglassIconSolidVellum,
  },
  "whiteboard": {
    "semibold": HourglassIconSemiboldWhiteboard,
  },
};

export const HourglassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
