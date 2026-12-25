import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaletteIconRegular as PaletteIconRegularChisel } from "../static/chisel/p.js";
import { PaletteIconLight as PaletteIconLightClassic, PaletteIconRegular as PaletteIconRegularClassic, PaletteIconSolid as PaletteIconSolidClassic, PaletteIconThin as PaletteIconThinClassic } from "../static/classic/p.js";
import { PaletteIconDefault as PaletteIconDefaultDuotone, PaletteIconLight as PaletteIconLightDuotone, PaletteIconRegular as PaletteIconRegularDuotone, PaletteIconThin as PaletteIconThinDuotone } from "../static/duotone/p.js";
import { PaletteIconSolid as PaletteIconSolidEtch } from "../static/etch/p.js";
import { PaletteIconThin as PaletteIconThinGraphite } from "../static/graphite/p.js";
import { PaletteIconDuoRegular as PaletteIconDuoRegularJelly, PaletteIconFillRegular as PaletteIconFillRegularJelly, PaletteIconRegular as PaletteIconRegularJelly } from "../static/jelly/p.js";
import { PaletteIconSolid as PaletteIconSolidMosaic } from "../static/mosaic/p.js";
import { PaletteIconDuoSolid as PaletteIconDuoSolidNotdog, PaletteIconSolid as PaletteIconSolidNotdog } from "../static/notdog/p.js";
import { PaletteIconRegular as PaletteIconRegularPixel } from "../static/pixel/p.js";
import { PaletteIconLight as PaletteIconLightSharp, PaletteIconRegular as PaletteIconRegularSharp, PaletteIconSolid as PaletteIconSolidSharp, PaletteIconThin as PaletteIconThinSharp } from "../static/sharp/p.js";
import { PaletteIconLight as PaletteIconLightSharpDuotone, PaletteIconRegular as PaletteIconRegularSharpDuotone, PaletteIconSolid as PaletteIconSolidSharpDuotone, PaletteIconThin as PaletteIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PaletteIconDuoRegular as PaletteIconDuoRegularSlab, PaletteIconPressDuoRegular as PaletteIconPressDuoRegularSlab, PaletteIconPressRegular as PaletteIconPressRegularSlab, PaletteIconRegular as PaletteIconRegularSlab } from "../static/slab/p.js";
import { PaletteIconLight as PaletteIconLightThumbprint } from "../static/thumbprint/p.js";
import { PaletteIconDuoSemibold as PaletteIconDuoSemiboldUtility, PaletteIconFillSemibold as PaletteIconFillSemiboldUtility, PaletteIconSemibold as PaletteIconSemiboldUtility } from "../static/utility/p.js";
import { PaletteIconSolid as PaletteIconSolidVellum } from "../static/vellum/p.js";
import { PaletteIconSemibold as PaletteIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": PaletteIconRegularChisel,
  },
  "classic": {
    "light": PaletteIconLightClassic,
    "regular": PaletteIconRegularClassic,
    "solid": PaletteIconSolidClassic,
    "thin": PaletteIconThinClassic,
  },
  "duotone": {
    "default": PaletteIconDefaultDuotone,
    "light": PaletteIconLightDuotone,
    "regular": PaletteIconRegularDuotone,
    "thin": PaletteIconThinDuotone,
  },
  "etch": {
    "solid": PaletteIconSolidEtch,
  },
  "graphite": {
    "thin": PaletteIconThinGraphite,
  },
  "jelly": {
    "duo-regular": PaletteIconDuoRegularJelly,
    "fill-regular": PaletteIconFillRegularJelly,
    "regular": PaletteIconRegularJelly,
  },
  "mosaic": {
    "solid": PaletteIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": PaletteIconDuoSolidNotdog,
    "solid": PaletteIconSolidNotdog,
  },
  "pixel": {
    "regular": PaletteIconRegularPixel,
  },
  "sharp": {
    "light": PaletteIconLightSharp,
    "regular": PaletteIconRegularSharp,
    "solid": PaletteIconSolidSharp,
    "thin": PaletteIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaletteIconLightSharpDuotone,
    "regular": PaletteIconRegularSharpDuotone,
    "solid": PaletteIconSolidSharpDuotone,
    "thin": PaletteIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": PaletteIconDuoRegularSlab,
    "press-duo-regular": PaletteIconPressDuoRegularSlab,
    "press-regular": PaletteIconPressRegularSlab,
    "regular": PaletteIconRegularSlab,
  },
  "thumbprint": {
    "light": PaletteIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": PaletteIconDuoSemiboldUtility,
    "fill-semibold": PaletteIconFillSemiboldUtility,
    "semibold": PaletteIconSemiboldUtility,
  },
  "vellum": {
    "solid": PaletteIconSolidVellum,
  },
  "whiteboard": {
    "semibold": PaletteIconSemiboldWhiteboard,
  },
};

export const PaletteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
