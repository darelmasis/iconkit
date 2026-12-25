import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PercentIconRegular as PercentIconRegularChisel } from "../static/chisel/p.js";
import { PercentIconLight as PercentIconLightClassic, PercentIconRegular as PercentIconRegularClassic, PercentIconSolid as PercentIconSolidClassic, PercentIconThin as PercentIconThinClassic } from "../static/classic/p.js";
import { PercentIconDefault as PercentIconDefaultDuotone, PercentIconLight as PercentIconLightDuotone, PercentIconRegular as PercentIconRegularDuotone, PercentIconThin as PercentIconThinDuotone } from "../static/duotone/p.js";
import { PercentIconSolid as PercentIconSolidEtch } from "../static/etch/p.js";
import { PercentIconThin as PercentIconThinGraphite } from "../static/graphite/p.js";
import { PercentIconDuoRegular as PercentIconDuoRegularJelly, PercentIconFillRegular as PercentIconFillRegularJelly, PercentIconRegular as PercentIconRegularJelly } from "../static/jelly/p.js";
import { PercentIconSolid as PercentIconSolidMosaic } from "../static/mosaic/p.js";
import { PercentIconDuoSolid as PercentIconDuoSolidNotdog, PercentIconSolid as PercentIconSolidNotdog } from "../static/notdog/p.js";
import { PercentIconRegular as PercentIconRegularPixel } from "../static/pixel/p.js";
import { PercentIconLight as PercentIconLightSharp, PercentIconRegular as PercentIconRegularSharp, PercentIconSolid as PercentIconSolidSharp, PercentIconThin as PercentIconThinSharp } from "../static/sharp/p.js";
import { PercentIconLight as PercentIconLightSharpDuotone, PercentIconRegular as PercentIconRegularSharpDuotone, PercentIconSolid as PercentIconSolidSharpDuotone, PercentIconThin as PercentIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PercentIconDuoRegular as PercentIconDuoRegularSlab, PercentIconPressDuoRegular as PercentIconPressDuoRegularSlab, PercentIconPressRegular as PercentIconPressRegularSlab, PercentIconRegular as PercentIconRegularSlab } from "../static/slab/p.js";
import { PercentIconLight as PercentIconLightThumbprint } from "../static/thumbprint/p.js";
import { PercentIconDuoSemibold as PercentIconDuoSemiboldUtility, PercentIconFillSemibold as PercentIconFillSemiboldUtility, PercentIconSemibold as PercentIconSemiboldUtility } from "../static/utility/p.js";
import { PercentIconSolid as PercentIconSolidVellum } from "../static/vellum/p.js";
import { PercentIconSemibold as PercentIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PercentIconRegularChisel,
  },
  "classic": {
    "light": PercentIconLightClassic,
    "regular": PercentIconRegularClassic,
    "solid": PercentIconSolidClassic,
    "thin": PercentIconThinClassic,
  },
  "duotone": {
    "default": PercentIconDefaultDuotone,
    "light": PercentIconLightDuotone,
    "regular": PercentIconRegularDuotone,
    "thin": PercentIconThinDuotone,
  },
  "etch": {
    "solid": PercentIconSolidEtch,
  },
  "graphite": {
    "thin": PercentIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PercentIconDuoRegularJelly,
    "fill-regular": PercentIconFillRegularJelly,
    "regular": PercentIconRegularJelly,
  },
  "mosaic": {
    "solid": PercentIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PercentIconDuoSolidNotdog,
    "solid": PercentIconSolidNotdog,
  },
  "pixel": {
    "regular": PercentIconRegularPixel,
  },
  "sharp": {
    "light": PercentIconLightSharp,
    "regular": PercentIconRegularSharp,
    "solid": PercentIconSolidSharp,
    "thin": PercentIconThinSharp,
  },
  "sharp-duotone": {
    "light": PercentIconLightSharpDuotone,
    "regular": PercentIconRegularSharpDuotone,
    "solid": PercentIconSolidSharpDuotone,
    "thin": PercentIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PercentIconDuoRegularSlab,
    "press-duo-regular": PercentIconPressDuoRegularSlab,
    "press-regular": PercentIconPressRegularSlab,
    "regular": PercentIconRegularSlab,
  },
  "thumbprint": {
    "light": PercentIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PercentIconDuoSemiboldUtility,
    "fill-semibold": PercentIconFillSemiboldUtility,
    "semibold": PercentIconSemiboldUtility,
  },
  "vellum": {
    "solid": PercentIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PercentIconSemiboldWhiteboard,
  },
};

export const PercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
