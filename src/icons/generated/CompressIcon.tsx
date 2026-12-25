import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CompressIconRegular as CompressIconRegularChisel } from "../static/chisel/c.js";
import { CompressIconLight as CompressIconLightClassic, CompressIconRegular as CompressIconRegularClassic, CompressIconSolid as CompressIconSolidClassic, CompressIconThin as CompressIconThinClassic } from "../static/classic/c.js";
import { CompressIconDefault as CompressIconDefaultDuotone, CompressIconLight as CompressIconLightDuotone, CompressIconRegular as CompressIconRegularDuotone, CompressIconThin as CompressIconThinDuotone } from "../static/duotone/c.js";
import { CompressIconSolid as CompressIconSolidEtch } from "../static/etch/c.js";
import { CompressIconThin as CompressIconThinGraphite } from "../static/graphite/c.js";
import { CompressIconDuoRegular as CompressIconDuoRegularJelly, CompressIconFillRegular as CompressIconFillRegularJelly, CompressIconRegular as CompressIconRegularJelly } from "../static/jelly/c.js";
import { CompressIconSolid as CompressIconSolidMosaic } from "../static/mosaic/c.js";
import { CompressIconDuoSolid as CompressIconDuoSolidNotdog, CompressIconSolid as CompressIconSolidNotdog } from "../static/notdog/c.js";
import { CompressIconRegular as CompressIconRegularPixel } from "../static/pixel/c.js";
import { CompressIconLight as CompressIconLightSharp, CompressIconRegular as CompressIconRegularSharp, CompressIconSolid as CompressIconSolidSharp, CompressIconThin as CompressIconThinSharp } from "../static/sharp/c.js";
import { CompressIconLight as CompressIconLightSharpDuotone, CompressIconRegular as CompressIconRegularSharpDuotone, CompressIconSolid as CompressIconSolidSharpDuotone, CompressIconThin as CompressIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CompressIconDuoRegular as CompressIconDuoRegularSlab, CompressIconPressDuoRegular as CompressIconPressDuoRegularSlab, CompressIconPressRegular as CompressIconPressRegularSlab, CompressIconRegular as CompressIconRegularSlab } from "../static/slab/c.js";
import { CompressIconLight as CompressIconLightThumbprint } from "../static/thumbprint/c.js";
import { CompressIconDuoSemibold as CompressIconDuoSemiboldUtility, CompressIconFillSemibold as CompressIconFillSemiboldUtility, CompressIconSemibold as CompressIconSemiboldUtility } from "../static/utility/c.js";
import { CompressIconSolid as CompressIconSolidVellum } from "../static/vellum/c.js";
import { CompressIconSemibold as CompressIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CompressIconRegularChisel,
  },
  "classic": {
    "light": CompressIconLightClassic,
    "regular": CompressIconRegularClassic,
    "solid": CompressIconSolidClassic,
    "thin": CompressIconThinClassic,
  },
  "duotone": {
    "default": CompressIconDefaultDuotone,
    "light": CompressIconLightDuotone,
    "regular": CompressIconRegularDuotone,
    "thin": CompressIconThinDuotone,
  },
  "etch": {
    "solid": CompressIconSolidEtch,
  },
  "graphite": {
    "thin": CompressIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CompressIconDuoRegularJelly,
    "fill-regular": CompressIconFillRegularJelly,
    "regular": CompressIconRegularJelly,
  },
  "mosaic": {
    "solid": CompressIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CompressIconDuoSolidNotdog,
    "solid": CompressIconSolidNotdog,
  },
  "pixel": {
    "regular": CompressIconRegularPixel,
  },
  "sharp": {
    "light": CompressIconLightSharp,
    "regular": CompressIconRegularSharp,
    "solid": CompressIconSolidSharp,
    "thin": CompressIconThinSharp,
  },
  "sharp-duotone": {
    "light": CompressIconLightSharpDuotone,
    "regular": CompressIconRegularSharpDuotone,
    "solid": CompressIconSolidSharpDuotone,
    "thin": CompressIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CompressIconDuoRegularSlab,
    "press-duo-regular": CompressIconPressDuoRegularSlab,
    "press-regular": CompressIconPressRegularSlab,
    "regular": CompressIconRegularSlab,
  },
  "thumbprint": {
    "light": CompressIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CompressIconDuoSemiboldUtility,
    "fill-semibold": CompressIconFillSemiboldUtility,
    "semibold": CompressIconSemiboldUtility,
  },
  "vellum": {
    "solid": CompressIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CompressIconSemiboldWhiteboard,
  },
};

export const CompressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
