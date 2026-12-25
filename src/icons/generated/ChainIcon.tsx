import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChainIconRegular as ChainIconRegularChisel } from "../static/chisel/c.js";
import { ChainIconLight as ChainIconLightClassic, ChainIconRegular as ChainIconRegularClassic, ChainIconSolid as ChainIconSolidClassic, ChainIconThin as ChainIconThinClassic } from "../static/classic/c.js";
import { ChainIconDefault as ChainIconDefaultDuotone, ChainIconLight as ChainIconLightDuotone, ChainIconRegular as ChainIconRegularDuotone, ChainIconThin as ChainIconThinDuotone } from "../static/duotone/c.js";
import { ChainIconSolid as ChainIconSolidEtch } from "../static/etch/c.js";
import { ChainIconThin as ChainIconThinGraphite } from "../static/graphite/c.js";
import { ChainIconDuoRegular as ChainIconDuoRegularJelly, ChainIconFillRegular as ChainIconFillRegularJelly, ChainIconRegular as ChainIconRegularJelly } from "../static/jelly/c.js";
import { ChainIconSolid as ChainIconSolidMosaic } from "../static/mosaic/c.js";
import { ChainIconDuoSolid as ChainIconDuoSolidNotdog, ChainIconSolid as ChainIconSolidNotdog } from "../static/notdog/c.js";
import { ChainIconRegular as ChainIconRegularPixel } from "../static/pixel/c.js";
import { ChainIconLight as ChainIconLightSharp, ChainIconRegular as ChainIconRegularSharp, ChainIconSolid as ChainIconSolidSharp, ChainIconThin as ChainIconThinSharp } from "../static/sharp/c.js";
import { ChainIconLight as ChainIconLightSharpDuotone, ChainIconRegular as ChainIconRegularSharpDuotone, ChainIconSolid as ChainIconSolidSharpDuotone, ChainIconThin as ChainIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { ChainIconDuoRegular as ChainIconDuoRegularSlab, ChainIconPressDuoRegular as ChainIconPressDuoRegularSlab, ChainIconPressRegular as ChainIconPressRegularSlab, ChainIconRegular as ChainIconRegularSlab } from "../static/slab/c.js";
import { ChainIconLight as ChainIconLightThumbprint } from "../static/thumbprint/c.js";
import { ChainIconDuoSemibold as ChainIconDuoSemiboldUtility, ChainIconFillSemibold as ChainIconFillSemiboldUtility, ChainIconSemibold as ChainIconSemiboldUtility } from "../static/utility/c.js";
import { ChainIconSolid as ChainIconSolidVellum } from "../static/vellum/c.js";
import { ChainIconSemibold as ChainIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": ChainIconRegularChisel,
  },
  "classic": {
    "light": ChainIconLightClassic,
    "regular": ChainIconRegularClassic,
    "solid": ChainIconSolidClassic,
    "thin": ChainIconThinClassic,
  },
  "duotone": {
    "default": ChainIconDefaultDuotone,
    "light": ChainIconLightDuotone,
    "regular": ChainIconRegularDuotone,
    "thin": ChainIconThinDuotone,
  },
  "etch": {
    "solid": ChainIconSolidEtch,
  },
  "graphite": {
    "thin": ChainIconThinGraphite,
  },
  "jelly": {
    "duo-regular": ChainIconDuoRegularJelly,
    "fill-regular": ChainIconFillRegularJelly,
    "regular": ChainIconRegularJelly,
  },
  "mosaic": {
    "solid": ChainIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": ChainIconDuoSolidNotdog,
    "solid": ChainIconSolidNotdog,
  },
  "pixel": {
    "regular": ChainIconRegularPixel,
  },
  "sharp": {
    "light": ChainIconLightSharp,
    "regular": ChainIconRegularSharp,
    "solid": ChainIconSolidSharp,
    "thin": ChainIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChainIconLightSharpDuotone,
    "regular": ChainIconRegularSharpDuotone,
    "solid": ChainIconSolidSharpDuotone,
    "thin": ChainIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": ChainIconDuoRegularSlab,
    "press-duo-regular": ChainIconPressDuoRegularSlab,
    "press-regular": ChainIconPressRegularSlab,
    "regular": ChainIconRegularSlab,
  },
  "thumbprint": {
    "light": ChainIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": ChainIconDuoSemiboldUtility,
    "fill-semibold": ChainIconFillSemiboldUtility,
    "semibold": ChainIconSemiboldUtility,
  },
  "vellum": {
    "solid": ChainIconSolidVellum,
  },
  "whiteboard": {
    "semibold": ChainIconSemiboldWhiteboard,
  },
};

export const ChainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
