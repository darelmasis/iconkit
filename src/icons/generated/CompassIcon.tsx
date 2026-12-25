import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CompassIconRegular as CompassIconRegularChisel } from "../static/chisel/c.js";
import { CompassIconLight as CompassIconLightClassic, CompassIconRegular as CompassIconRegularClassic, CompassIconSolid as CompassIconSolidClassic, CompassIconThin as CompassIconThinClassic } from "../static/classic/c.js";
import { CompassIconDefault as CompassIconDefaultDuotone, CompassIconLight as CompassIconLightDuotone, CompassIconRegular as CompassIconRegularDuotone, CompassIconThin as CompassIconThinDuotone } from "../static/duotone/c.js";
import { CompassIconSolid as CompassIconSolidEtch } from "../static/etch/c.js";
import { CompassIconThin as CompassIconThinGraphite } from "../static/graphite/c.js";
import { CompassIconDuoRegular as CompassIconDuoRegularJelly, CompassIconFillRegular as CompassIconFillRegularJelly, CompassIconRegular as CompassIconRegularJelly } from "../static/jelly/c.js";
import { CompassIconSolid as CompassIconSolidMosaic } from "../static/mosaic/c.js";
import { CompassIconDuoSolid as CompassIconDuoSolidNotdog, CompassIconSolid as CompassIconSolidNotdog } from "../static/notdog/c.js";
import { CompassIconRegular as CompassIconRegularPixel } from "../static/pixel/c.js";
import { CompassIconLight as CompassIconLightSharp, CompassIconRegular as CompassIconRegularSharp, CompassIconSolid as CompassIconSolidSharp, CompassIconThin as CompassIconThinSharp } from "../static/sharp/c.js";
import { CompassIconLight as CompassIconLightSharpDuotone, CompassIconRegular as CompassIconRegularSharpDuotone, CompassIconSolid as CompassIconSolidSharpDuotone, CompassIconThin as CompassIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CompassIconDuoRegular as CompassIconDuoRegularSlab, CompassIconPressDuoRegular as CompassIconPressDuoRegularSlab, CompassIconPressRegular as CompassIconPressRegularSlab, CompassIconRegular as CompassIconRegularSlab } from "../static/slab/c.js";
import { CompassIconLight as CompassIconLightThumbprint } from "../static/thumbprint/c.js";
import { CompassIconDuoSemibold as CompassIconDuoSemiboldUtility, CompassIconFillSemibold as CompassIconFillSemiboldUtility, CompassIconSemibold as CompassIconSemiboldUtility } from "../static/utility/c.js";
import { CompassIconSolid as CompassIconSolidVellum } from "../static/vellum/c.js";
import { CompassIconSemibold as CompassIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": CompassIconRegularChisel,
  },
  "classic": {
    "light": CompassIconLightClassic,
    "regular": CompassIconRegularClassic,
    "solid": CompassIconSolidClassic,
    "thin": CompassIconThinClassic,
  },
  "duotone": {
    "default": CompassIconDefaultDuotone,
    "light": CompassIconLightDuotone,
    "regular": CompassIconRegularDuotone,
    "thin": CompassIconThinDuotone,
  },
  "etch": {
    "solid": CompassIconSolidEtch,
  },
  "graphite": {
    "thin": CompassIconThinGraphite,
  },
  "jelly": {
    "duo-regular": CompassIconDuoRegularJelly,
    "fill-regular": CompassIconFillRegularJelly,
    "regular": CompassIconRegularJelly,
  },
  "mosaic": {
    "solid": CompassIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": CompassIconDuoSolidNotdog,
    "solid": CompassIconSolidNotdog,
  },
  "pixel": {
    "regular": CompassIconRegularPixel,
  },
  "sharp": {
    "light": CompassIconLightSharp,
    "regular": CompassIconRegularSharp,
    "solid": CompassIconSolidSharp,
    "thin": CompassIconThinSharp,
  },
  "sharp-duotone": {
    "light": CompassIconLightSharpDuotone,
    "regular": CompassIconRegularSharpDuotone,
    "solid": CompassIconSolidSharpDuotone,
    "thin": CompassIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": CompassIconDuoRegularSlab,
    "press-duo-regular": CompassIconPressDuoRegularSlab,
    "press-regular": CompassIconPressRegularSlab,
    "regular": CompassIconRegularSlab,
  },
  "thumbprint": {
    "light": CompassIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": CompassIconDuoSemiboldUtility,
    "fill-semibold": CompassIconFillSemiboldUtility,
    "semibold": CompassIconSemiboldUtility,
  },
  "vellum": {
    "solid": CompassIconSolidVellum,
  },
  "whiteboard": {
    "semibold": CompassIconSemiboldWhiteboard,
  },
};

export const CompassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
