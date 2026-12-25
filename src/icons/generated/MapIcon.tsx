import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MapIconRegular as MapIconRegularChisel } from "../static/chisel/m.js";
import { MapIconLight as MapIconLightClassic, MapIconRegular as MapIconRegularClassic, MapIconSolid as MapIconSolidClassic, MapIconThin as MapIconThinClassic } from "../static/classic/m.js";
import { MapIconDefault as MapIconDefaultDuotone, MapIconLight as MapIconLightDuotone, MapIconRegular as MapIconRegularDuotone, MapIconThin as MapIconThinDuotone } from "../static/duotone/m.js";
import { MapIconSolid as MapIconSolidEtch } from "../static/etch/m.js";
import { MapIconThin as MapIconThinGraphite } from "../static/graphite/m.js";
import { MapIconDuoRegular as MapIconDuoRegularJelly, MapIconFillRegular as MapIconFillRegularJelly, MapIconRegular as MapIconRegularJelly } from "../static/jelly/m.js";
import { MapIconSolid as MapIconSolidMosaic } from "../static/mosaic/m.js";
import { MapIconDuoSolid as MapIconDuoSolidNotdog, MapIconSolid as MapIconSolidNotdog } from "../static/notdog/m.js";
import { MapIconRegular as MapIconRegularPixel } from "../static/pixel/m.js";
import { MapIconLight as MapIconLightSharp, MapIconRegular as MapIconRegularSharp, MapIconSolid as MapIconSolidSharp, MapIconThin as MapIconThinSharp } from "../static/sharp/m.js";
import { MapIconLight as MapIconLightSharpDuotone, MapIconRegular as MapIconRegularSharpDuotone, MapIconSolid as MapIconSolidSharpDuotone, MapIconThin as MapIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MapIconDuoRegular as MapIconDuoRegularSlab, MapIconPressDuoRegular as MapIconPressDuoRegularSlab, MapIconPressRegular as MapIconPressRegularSlab, MapIconRegular as MapIconRegularSlab } from "../static/slab/m.js";
import { MapIconLight as MapIconLightThumbprint } from "../static/thumbprint/m.js";
import { MapIconDuoSemibold as MapIconDuoSemiboldUtility, MapIconFillSemibold as MapIconFillSemiboldUtility, MapIconSemibold as MapIconSemiboldUtility } from "../static/utility/m.js";
import { MapIconSolid as MapIconSolidVellum } from "../static/vellum/m.js";
import { MapIconSemibold as MapIconSemiboldWhiteboard } from "../static/whiteboard/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": MapIconRegularChisel,
  },
  "classic": {
    "light": MapIconLightClassic,
    "regular": MapIconRegularClassic,
    "solid": MapIconSolidClassic,
    "thin": MapIconThinClassic,
  },
  "duotone": {
    "default": MapIconDefaultDuotone,
    "light": MapIconLightDuotone,
    "regular": MapIconRegularDuotone,
    "thin": MapIconThinDuotone,
  },
  "etch": {
    "solid": MapIconSolidEtch,
  },
  "graphite": {
    "thin": MapIconThinGraphite,
  },
  "jelly": {
    "duo-regular": MapIconDuoRegularJelly,
    "fill-regular": MapIconFillRegularJelly,
    "regular": MapIconRegularJelly,
  },
  "mosaic": {
    "solid": MapIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": MapIconDuoSolidNotdog,
    "solid": MapIconSolidNotdog,
  },
  "pixel": {
    "regular": MapIconRegularPixel,
  },
  "sharp": {
    "light": MapIconLightSharp,
    "regular": MapIconRegularSharp,
    "solid": MapIconSolidSharp,
    "thin": MapIconThinSharp,
  },
  "sharp-duotone": {
    "light": MapIconLightSharpDuotone,
    "regular": MapIconRegularSharpDuotone,
    "solid": MapIconSolidSharpDuotone,
    "thin": MapIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": MapIconDuoRegularSlab,
    "press-duo-regular": MapIconPressDuoRegularSlab,
    "press-regular": MapIconPressRegularSlab,
    "regular": MapIconRegularSlab,
  },
  "thumbprint": {
    "light": MapIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": MapIconDuoSemiboldUtility,
    "fill-semibold": MapIconFillSemiboldUtility,
    "semibold": MapIconSemiboldUtility,
  },
  "vellum": {
    "solid": MapIconSolidVellum,
  },
  "whiteboard": {
    "semibold": MapIconSemiboldWhiteboard,
  },
};

export const MapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
