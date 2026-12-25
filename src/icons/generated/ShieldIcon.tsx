import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShieldIconRegular as ShieldIconRegularChisel } from "../static/chisel/s.js";
import { ShieldIconLight as ShieldIconLightClassic, ShieldIconRegular as ShieldIconRegularClassic, ShieldIconSolid as ShieldIconSolidClassic, ShieldIconThin as ShieldIconThinClassic } from "../static/classic/s.js";
import { ShieldIconLight as ShieldIconLightDuotone, ShieldIconRegular as ShieldIconRegularDuotone, ShieldIconThin as ShieldIconThinDuotone } from "../static/duotone/s.js";
import { ShieldIconSolid as ShieldIconSolidEtch } from "../static/etch/s.js";
import { ShieldIconThin as ShieldIconThinGraphite } from "../static/graphite/s.js";
import { ShieldIconDuoRegular as ShieldIconDuoRegularJelly, ShieldIconFillRegular as ShieldIconFillRegularJelly, ShieldIconRegular as ShieldIconRegularJelly } from "../static/jelly/s.js";
import { ShieldIconSolid as ShieldIconSolidMosaic } from "../static/mosaic/s.js";
import { ShieldIconDuoSolid as ShieldIconDuoSolidNotdog, ShieldIconSolid as ShieldIconSolidNotdog } from "../static/notdog/s.js";
import { ShieldIconRegular as ShieldIconRegularPixel } from "../static/pixel/s.js";
import { ShieldIconLight as ShieldIconLightSharp, ShieldIconRegular as ShieldIconRegularSharp, ShieldIconSolid as ShieldIconSolidSharp, ShieldIconThin as ShieldIconThinSharp } from "../static/sharp/s.js";
import { ShieldIconLight as ShieldIconLightSharpDuotone, ShieldIconRegular as ShieldIconRegularSharpDuotone, ShieldIconThin as ShieldIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ShieldIconDuoRegular as ShieldIconDuoRegularSlab, ShieldIconPressDuoRegular as ShieldIconPressDuoRegularSlab, ShieldIconPressRegular as ShieldIconPressRegularSlab, ShieldIconRegular as ShieldIconRegularSlab } from "../static/slab/s.js";
import { ShieldIconLight as ShieldIconLightThumbprint } from "../static/thumbprint/s.js";
import { ShieldIconDuoSemibold as ShieldIconDuoSemiboldUtility, ShieldIconFillSemibold as ShieldIconFillSemiboldUtility, ShieldIconSemibold as ShieldIconSemiboldUtility } from "../static/utility/s.js";
import { ShieldIconSolid as ShieldIconSolidVellum } from "../static/vellum/s.js";
import { ShieldIconSemibold as ShieldIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ShieldIconRegularChisel,
  },
  "classic": {
    "light": ShieldIconLightClassic,
    "regular": ShieldIconRegularClassic,
    "solid": ShieldIconSolidClassic,
    "thin": ShieldIconThinClassic,
  },
  "duotone": {
    "light": ShieldIconLightDuotone,
    "regular": ShieldIconRegularDuotone,
    "thin": ShieldIconThinDuotone,
  },
  "etch": {
    "solid": ShieldIconSolidEtch,
  },
  "graphite": {
    "thin": ShieldIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ShieldIconDuoRegularJelly,
    "fill-regular": ShieldIconFillRegularJelly,
    "regular": ShieldIconRegularJelly,
  },
  "mosaic": {
    "solid": ShieldIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ShieldIconDuoSolidNotdog,
    "solid": ShieldIconSolidNotdog,
  },
  "pixel": {
    "regular": ShieldIconRegularPixel,
  },
  "sharp": {
    "light": ShieldIconLightSharp,
    "regular": ShieldIconRegularSharp,
    "solid": ShieldIconSolidSharp,
    "thin": ShieldIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShieldIconLightSharpDuotone,
    "regular": ShieldIconRegularSharpDuotone,
    "thin": ShieldIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ShieldIconDuoRegularSlab,
    "press-duo-regular": ShieldIconPressDuoRegularSlab,
    "press-regular": ShieldIconPressRegularSlab,
    "regular": ShieldIconRegularSlab,
  },
  "thumbprint": {
    "light": ShieldIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ShieldIconDuoSemiboldUtility,
    "fill-semibold": ShieldIconFillSemiboldUtility,
    "semibold": ShieldIconSemiboldUtility,
  },
  "vellum": {
    "solid": ShieldIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ShieldIconSemiboldWhiteboard,
  },
};

export const ShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
