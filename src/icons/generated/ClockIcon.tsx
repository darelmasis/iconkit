import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockIconRegular as ClockIconRegularChisel } from "../static/chisel/c.js";
import { ClockIconLight as ClockIconLightClassic, ClockIconRegular as ClockIconRegularClassic, ClockIconSolid as ClockIconSolidClassic, ClockIconThin as ClockIconThinClassic } from "../static/classic/c.js";
import { ClockIconDefault as ClockIconDefaultDuotone, ClockIconLight as ClockIconLightDuotone, ClockIconRegular as ClockIconRegularDuotone, ClockIconThin as ClockIconThinDuotone } from "../static/duotone/c.js";
import { ClockIconSolid as ClockIconSolidEtch } from "../static/etch/c.js";
import { ClockIconThin as ClockIconThinGraphite } from "../static/graphite/c.js";
import { ClockIconDuoRegular as ClockIconDuoRegularJelly, ClockIconFillRegular as ClockIconFillRegularJelly, ClockIconRegular as ClockIconRegularJelly } from "../static/jelly/c.js";
import { ClockIconSolid as ClockIconSolidMosaic } from "../static/mosaic/c.js";
import { ClockIconDuoSolid as ClockIconDuoSolidNotdog, ClockIconSolid as ClockIconSolidNotdog } from "../static/notdog/c.js";
import { ClockIconRegular as ClockIconRegularPixel } from "../static/pixel/c.js";
import { ClockIconLight as ClockIconLightSharp, ClockIconRegular as ClockIconRegularSharp, ClockIconSolid as ClockIconSolidSharp, ClockIconThin as ClockIconThinSharp } from "../static/sharp/c.js";
import { ClockIconLight as ClockIconLightSharpDuotone, ClockIconRegular as ClockIconRegularSharpDuotone, ClockIconSolid as ClockIconSolidSharpDuotone, ClockIconThin as ClockIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { ClockIconDuoRegular as ClockIconDuoRegularSlab, ClockIconPressDuoRegular as ClockIconPressDuoRegularSlab, ClockIconPressRegular as ClockIconPressRegularSlab, ClockIconRegular as ClockIconRegularSlab } from "../static/slab/c.js";
import { ClockIconLight as ClockIconLightThumbprint } from "../static/thumbprint/c.js";
import { ClockIconDuoSemibold as ClockIconDuoSemiboldUtility, ClockIconFillSemibold as ClockIconFillSemiboldUtility, ClockIconSemibold as ClockIconSemiboldUtility } from "../static/utility/c.js";
import { ClockIconSolid as ClockIconSolidVellum } from "../static/vellum/c.js";
import { ClockIconSemibold as ClockIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ClockIconRegularChisel,
  },
  "classic": {
    "light": ClockIconLightClassic,
    "regular": ClockIconRegularClassic,
    "solid": ClockIconSolidClassic,
    "thin": ClockIconThinClassic,
  },
  "duotone": {
    "default": ClockIconDefaultDuotone,
    "light": ClockIconLightDuotone,
    "regular": ClockIconRegularDuotone,
    "thin": ClockIconThinDuotone,
  },
  "etch": {
    "solid": ClockIconSolidEtch,
  },
  "graphite": {
    "thin": ClockIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ClockIconDuoRegularJelly,
    "fill-regular": ClockIconFillRegularJelly,
    "regular": ClockIconRegularJelly,
  },
  "mosaic": {
    "solid": ClockIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ClockIconDuoSolidNotdog,
    "solid": ClockIconSolidNotdog,
  },
  "pixel": {
    "regular": ClockIconRegularPixel,
  },
  "sharp": {
    "light": ClockIconLightSharp,
    "regular": ClockIconRegularSharp,
    "solid": ClockIconSolidSharp,
    "thin": ClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockIconLightSharpDuotone,
    "regular": ClockIconRegularSharpDuotone,
    "solid": ClockIconSolidSharpDuotone,
    "thin": ClockIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ClockIconDuoRegularSlab,
    "press-duo-regular": ClockIconPressDuoRegularSlab,
    "press-regular": ClockIconPressRegularSlab,
    "regular": ClockIconRegularSlab,
  },
  "thumbprint": {
    "light": ClockIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ClockIconDuoSemiboldUtility,
    "fill-semibold": ClockIconFillSemiboldUtility,
    "semibold": ClockIconSemiboldUtility,
  },
  "vellum": {
    "solid": ClockIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ClockIconSemiboldWhiteboard,
  },
};

export const ClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
