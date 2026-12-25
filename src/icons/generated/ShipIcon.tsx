import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShipIconRegular as ShipIconRegularChisel } from "../static/chisel/s.js";
import { ShipIconLight as ShipIconLightClassic, ShipIconRegular as ShipIconRegularClassic, ShipIconSolid as ShipIconSolidClassic, ShipIconThin as ShipIconThinClassic } from "../static/classic/s.js";
import { ShipIconDefault as ShipIconDefaultDuotone, ShipIconLight as ShipIconLightDuotone, ShipIconRegular as ShipIconRegularDuotone, ShipIconThin as ShipIconThinDuotone } from "../static/duotone/s.js";
import { ShipIconSolid as ShipIconSolidEtch } from "../static/etch/s.js";
import { ShipIconThin as ShipIconThinGraphite } from "../static/graphite/s.js";
import { ShipIconDuoRegular as ShipIconDuoRegularJelly, ShipIconFillRegular as ShipIconFillRegularJelly, ShipIconRegular as ShipIconRegularJelly } from "../static/jelly/s.js";
import { ShipIconSolid as ShipIconSolidMosaic } from "../static/mosaic/s.js";
import { ShipIconDuoSolid as ShipIconDuoSolidNotdog, ShipIconSolid as ShipIconSolidNotdog } from "../static/notdog/s.js";
import { ShipIconRegular as ShipIconRegularPixel } from "../static/pixel/s.js";
import { ShipIconLight as ShipIconLightSharp, ShipIconRegular as ShipIconRegularSharp, ShipIconSolid as ShipIconSolidSharp, ShipIconThin as ShipIconThinSharp } from "../static/sharp/s.js";
import { ShipIconLight as ShipIconLightSharpDuotone, ShipIconRegular as ShipIconRegularSharpDuotone, ShipIconSolid as ShipIconSolidSharpDuotone, ShipIconThin as ShipIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ShipIconDuoRegular as ShipIconDuoRegularSlab, ShipIconPressDuoRegular as ShipIconPressDuoRegularSlab, ShipIconPressRegular as ShipIconPressRegularSlab, ShipIconRegular as ShipIconRegularSlab } from "../static/slab/s.js";
import { ShipIconLight as ShipIconLightThumbprint } from "../static/thumbprint/s.js";
import { ShipIconDuoSemibold as ShipIconDuoSemiboldUtility, ShipIconFillSemibold as ShipIconFillSemiboldUtility, ShipIconSemibold as ShipIconSemiboldUtility } from "../static/utility/s.js";
import { ShipIconSolid as ShipIconSolidVellum } from "../static/vellum/s.js";
import { ShipIconSemibold as ShipIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ShipIconRegularChisel,
  },
  "classic": {
    "light": ShipIconLightClassic,
    "regular": ShipIconRegularClassic,
    "solid": ShipIconSolidClassic,
    "thin": ShipIconThinClassic,
  },
  "duotone": {
    "default": ShipIconDefaultDuotone,
    "light": ShipIconLightDuotone,
    "regular": ShipIconRegularDuotone,
    "thin": ShipIconThinDuotone,
  },
  "etch": {
    "solid": ShipIconSolidEtch,
  },
  "graphite": {
    "thin": ShipIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ShipIconDuoRegularJelly,
    "fill-regular": ShipIconFillRegularJelly,
    "regular": ShipIconRegularJelly,
  },
  "mosaic": {
    "solid": ShipIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ShipIconDuoSolidNotdog,
    "solid": ShipIconSolidNotdog,
  },
  "pixel": {
    "regular": ShipIconRegularPixel,
  },
  "sharp": {
    "light": ShipIconLightSharp,
    "regular": ShipIconRegularSharp,
    "solid": ShipIconSolidSharp,
    "thin": ShipIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShipIconLightSharpDuotone,
    "regular": ShipIconRegularSharpDuotone,
    "solid": ShipIconSolidSharpDuotone,
    "thin": ShipIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ShipIconDuoRegularSlab,
    "press-duo-regular": ShipIconPressDuoRegularSlab,
    "press-regular": ShipIconPressRegularSlab,
    "regular": ShipIconRegularSlab,
  },
  "thumbprint": {
    "light": ShipIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ShipIconDuoSemiboldUtility,
    "fill-semibold": ShipIconFillSemiboldUtility,
    "semibold": ShipIconSemiboldUtility,
  },
  "vellum": {
    "solid": ShipIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ShipIconSemiboldWhiteboard,
  },
};

export const ShipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
