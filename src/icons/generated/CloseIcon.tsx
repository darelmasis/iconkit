import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloseIconRegular as CloseIconRegularChisel } from "../static/chisel/c.js";
import { CloseIconLight as CloseIconLightClassic, CloseIconRegular as CloseIconRegularClassic, CloseIconSolid as CloseIconSolidClassic, CloseIconThin as CloseIconThinClassic } from "../static/classic/c.js";
import { CloseIconLight as CloseIconLightDuotone, CloseIconRegular as CloseIconRegularDuotone, CloseIconThin as CloseIconThinDuotone } from "../static/duotone/c.js";
import { CloseIconSolid as CloseIconSolidEtch } from "../static/etch/c.js";
import { CloseIconThin as CloseIconThinGraphite } from "../static/graphite/c.js";
import { CloseIconDuoRegular as CloseIconDuoRegularJelly, CloseIconFillRegular as CloseIconFillRegularJelly, CloseIconRegular as CloseIconRegularJelly } from "../static/jelly/c.js";
import { CloseIconSolid as CloseIconSolidMosaic } from "../static/mosaic/c.js";
import { CloseIconDuoSolid as CloseIconDuoSolidNotdog, CloseIconSolid as CloseIconSolidNotdog } from "../static/notdog/c.js";
import { CloseIconRegular as CloseIconRegularPixel } from "../static/pixel/c.js";
import { CloseIconLight as CloseIconLightSharp, CloseIconRegular as CloseIconRegularSharp, CloseIconSolid as CloseIconSolidSharp, CloseIconThin as CloseIconThinSharp } from "../static/sharp/c.js";
import { CloseIconLight as CloseIconLightSharpDuotone, CloseIconRegular as CloseIconRegularSharpDuotone, CloseIconThin as CloseIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CloseIconDuoRegular as CloseIconDuoRegularSlab, CloseIconPressDuoRegular as CloseIconPressDuoRegularSlab, CloseIconPressRegular as CloseIconPressRegularSlab, CloseIconRegular as CloseIconRegularSlab } from "../static/slab/c.js";
import { CloseIconLight as CloseIconLightThumbprint } from "../static/thumbprint/c.js";
import { CloseIconDuoSemibold as CloseIconDuoSemiboldUtility, CloseIconFillSemibold as CloseIconFillSemiboldUtility, CloseIconSemibold as CloseIconSemiboldUtility } from "../static/utility/c.js";
import { CloseIconSolid as CloseIconSolidVellum } from "../static/vellum/c.js";
import { CloseIconSemibold as CloseIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CloseIconRegularChisel,
  },
  "classic": {
    "light": CloseIconLightClassic,
    "regular": CloseIconRegularClassic,
    "solid": CloseIconSolidClassic,
    "thin": CloseIconThinClassic,
  },
  "duotone": {
    "light": CloseIconLightDuotone,
    "regular": CloseIconRegularDuotone,
    "thin": CloseIconThinDuotone,
  },
  "etch": {
    "solid": CloseIconSolidEtch,
  },
  "graphite": {
    "thin": CloseIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CloseIconDuoRegularJelly,
    "fill-regular": CloseIconFillRegularJelly,
    "regular": CloseIconRegularJelly,
  },
  "mosaic": {
    "solid": CloseIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CloseIconDuoSolidNotdog,
    "solid": CloseIconSolidNotdog,
  },
  "pixel": {
    "regular": CloseIconRegularPixel,
  },
  "sharp": {
    "light": CloseIconLightSharp,
    "regular": CloseIconRegularSharp,
    "solid": CloseIconSolidSharp,
    "thin": CloseIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloseIconLightSharpDuotone,
    "regular": CloseIconRegularSharpDuotone,
    "thin": CloseIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CloseIconDuoRegularSlab,
    "press-duo-regular": CloseIconPressDuoRegularSlab,
    "press-regular": CloseIconPressRegularSlab,
    "regular": CloseIconRegularSlab,
  },
  "thumbprint": {
    "light": CloseIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CloseIconDuoSemiboldUtility,
    "fill-semibold": CloseIconFillSemiboldUtility,
    "semibold": CloseIconSemiboldUtility,
  },
  "vellum": {
    "solid": CloseIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CloseIconSemiboldWhiteboard,
  },
};

export const CloseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
