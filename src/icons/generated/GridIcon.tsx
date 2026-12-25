import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridIconRegular as GridIconRegularChisel } from "../static/chisel/g.js";
import { GridIconLight as GridIconLightClassic, GridIconRegular as GridIconRegularClassic, GridIconSolid as GridIconSolidClassic, GridIconThin as GridIconThinClassic } from "../static/classic/g.js";
import { GridIconDefault as GridIconDefaultDuotone, GridIconLight as GridIconLightDuotone, GridIconRegular as GridIconRegularDuotone, GridIconThin as GridIconThinDuotone } from "../static/duotone/g.js";
import { GridIconSolid as GridIconSolidEtch } from "../static/etch/g.js";
import { GridIconThin as GridIconThinGraphite } from "../static/graphite/g.js";
import { GridIconDuoRegular as GridIconDuoRegularJelly, GridIconFillRegular as GridIconFillRegularJelly, GridIconRegular as GridIconRegularJelly } from "../static/jelly/g.js";
import { GridIconSolid as GridIconSolidMosaic } from "../static/mosaic/g.js";
import { GridIconDuoSolid as GridIconDuoSolidNotdog, GridIconSolid as GridIconSolidNotdog } from "../static/notdog/g.js";
import { GridIconRegular as GridIconRegularPixel } from "../static/pixel/g.js";
import { GridIconLight as GridIconLightSharp, GridIconRegular as GridIconRegularSharp, GridIconSolid as GridIconSolidSharp, GridIconThin as GridIconThinSharp } from "../static/sharp/g.js";
import { GridIconLight as GridIconLightSharpDuotone, GridIconRegular as GridIconRegularSharpDuotone, GridIconSolid as GridIconSolidSharpDuotone, GridIconThin as GridIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GridIconDuoRegular as GridIconDuoRegularSlab, GridIconPressDuoRegular as GridIconPressDuoRegularSlab, GridIconPressRegular as GridIconPressRegularSlab, GridIconRegular as GridIconRegularSlab } from "../static/slab/g.js";
import { GridIconLight as GridIconLightThumbprint } from "../static/thumbprint/g.js";
import { GridIconSolid as GridIconSolidVellum } from "../static/vellum/g.js";
import { GridIconSemibold as GridIconSemiboldWhiteboard } from "../static/whiteboard/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": GridIconRegularChisel,
  },
  "classic": {
    "light": GridIconLightClassic,
    "regular": GridIconRegularClassic,
    "solid": GridIconSolidClassic,
    "thin": GridIconThinClassic,
  },
  "duotone": {
    "default": GridIconDefaultDuotone,
    "light": GridIconLightDuotone,
    "regular": GridIconRegularDuotone,
    "thin": GridIconThinDuotone,
  },
  "etch": {
    "solid": GridIconSolidEtch,
  },
  "graphite": {
    "thin": GridIconThinGraphite,
  },
  "jelly": {
    "duo-regular": GridIconDuoRegularJelly,
    "fill-regular": GridIconFillRegularJelly,
    "regular": GridIconRegularJelly,
  },
  "mosaic": {
    "solid": GridIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": GridIconDuoSolidNotdog,
    "solid": GridIconSolidNotdog,
  },
  "pixel": {
    "regular": GridIconRegularPixel,
  },
  "sharp": {
    "light": GridIconLightSharp,
    "regular": GridIconRegularSharp,
    "solid": GridIconSolidSharp,
    "thin": GridIconThinSharp,
  },
  "sharp-duotone": {
    "light": GridIconLightSharpDuotone,
    "regular": GridIconRegularSharpDuotone,
    "solid": GridIconSolidSharpDuotone,
    "thin": GridIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": GridIconDuoRegularSlab,
    "press-duo-regular": GridIconPressDuoRegularSlab,
    "press-regular": GridIconPressRegularSlab,
    "regular": GridIconRegularSlab,
  },
  "thumbprint": {
    "light": GridIconLightThumbprint,
  },
  "vellum": {
    "solid": GridIconSolidVellum,
  },
  "whiteboard": {
    "semibold": GridIconSemiboldWhiteboard,
  },
};

export const GridIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
