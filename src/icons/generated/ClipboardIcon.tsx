import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardIconRegular as ClipboardIconRegularChisel } from "../static/chisel/c.js";
import { ClipboardIconLight as ClipboardIconLightClassic, ClipboardIconRegular as ClipboardIconRegularClassic, ClipboardIconSolid as ClipboardIconSolidClassic, ClipboardIconThin as ClipboardIconThinClassic } from "../static/classic/c.js";
import { ClipboardIconDefault as ClipboardIconDefaultDuotone, ClipboardIconLight as ClipboardIconLightDuotone, ClipboardIconRegular as ClipboardIconRegularDuotone, ClipboardIconThin as ClipboardIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardIconSolid as ClipboardIconSolidEtch } from "../static/etch/c.js";
import { ClipboardIconThin as ClipboardIconThinGraphite } from "../static/graphite/c.js";
import { ClipboardIconDuoRegular as ClipboardIconDuoRegularJelly, ClipboardIconFillRegular as ClipboardIconFillRegularJelly, ClipboardIconRegular as ClipboardIconRegularJelly } from "../static/jelly/c.js";
import { ClipboardIconSolid as ClipboardIconSolidMosaic } from "../static/mosaic/c.js";
import { ClipboardIconDuoSolid as ClipboardIconDuoSolidNotdog, ClipboardIconSolid as ClipboardIconSolidNotdog } from "../static/notdog/c.js";
import { ClipboardIconRegular as ClipboardIconRegularPixel } from "../static/pixel/c.js";
import { ClipboardIconLight as ClipboardIconLightSharp, ClipboardIconRegular as ClipboardIconRegularSharp, ClipboardIconSolid as ClipboardIconSolidSharp, ClipboardIconThin as ClipboardIconThinSharp } from "../static/sharp/c.js";
import { ClipboardIconLight as ClipboardIconLightSharpDuotone, ClipboardIconRegular as ClipboardIconRegularSharpDuotone, ClipboardIconSolid as ClipboardIconSolidSharpDuotone, ClipboardIconThin as ClipboardIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { ClipboardIconDuoRegular as ClipboardIconDuoRegularSlab, ClipboardIconPressDuoRegular as ClipboardIconPressDuoRegularSlab, ClipboardIconPressRegular as ClipboardIconPressRegularSlab, ClipboardIconRegular as ClipboardIconRegularSlab } from "../static/slab/c.js";
import { ClipboardIconLight as ClipboardIconLightThumbprint } from "../static/thumbprint/c.js";
import { ClipboardIconDuoSemibold as ClipboardIconDuoSemiboldUtility, ClipboardIconFillSemibold as ClipboardIconFillSemiboldUtility, ClipboardIconSemibold as ClipboardIconSemiboldUtility } from "../static/utility/c.js";
import { ClipboardIconSolid as ClipboardIconSolidVellum } from "../static/vellum/c.js";
import { ClipboardIconSemibold as ClipboardIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ClipboardIconRegularChisel,
  },
  "classic": {
    "light": ClipboardIconLightClassic,
    "regular": ClipboardIconRegularClassic,
    "solid": ClipboardIconSolidClassic,
    "thin": ClipboardIconThinClassic,
  },
  "duotone": {
    "default": ClipboardIconDefaultDuotone,
    "light": ClipboardIconLightDuotone,
    "regular": ClipboardIconRegularDuotone,
    "thin": ClipboardIconThinDuotone,
  },
  "etch": {
    "solid": ClipboardIconSolidEtch,
  },
  "graphite": {
    "thin": ClipboardIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ClipboardIconDuoRegularJelly,
    "fill-regular": ClipboardIconFillRegularJelly,
    "regular": ClipboardIconRegularJelly,
  },
  "mosaic": {
    "solid": ClipboardIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ClipboardIconDuoSolidNotdog,
    "solid": ClipboardIconSolidNotdog,
  },
  "pixel": {
    "regular": ClipboardIconRegularPixel,
  },
  "sharp": {
    "light": ClipboardIconLightSharp,
    "regular": ClipboardIconRegularSharp,
    "solid": ClipboardIconSolidSharp,
    "thin": ClipboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardIconLightSharpDuotone,
    "regular": ClipboardIconRegularSharpDuotone,
    "solid": ClipboardIconSolidSharpDuotone,
    "thin": ClipboardIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ClipboardIconDuoRegularSlab,
    "press-duo-regular": ClipboardIconPressDuoRegularSlab,
    "press-regular": ClipboardIconPressRegularSlab,
    "regular": ClipboardIconRegularSlab,
  },
  "thumbprint": {
    "light": ClipboardIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ClipboardIconDuoSemiboldUtility,
    "fill-semibold": ClipboardIconFillSemiboldUtility,
    "semibold": ClipboardIconSemiboldUtility,
  },
  "vellum": {
    "solid": ClipboardIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ClipboardIconSemiboldWhiteboard,
  },
};

export const ClipboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
