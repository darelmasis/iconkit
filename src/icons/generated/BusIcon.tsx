import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BusIconRegular as BusIconRegularChisel } from "../static/chisel/b.js";
import { BusIconLight as BusIconLightClassic, BusIconRegular as BusIconRegularClassic, BusIconSolid as BusIconSolidClassic, BusIconThin as BusIconThinClassic } from "../static/classic/b.js";
import { BusIconDefault as BusIconDefaultDuotone, BusIconLight as BusIconLightDuotone, BusIconRegular as BusIconRegularDuotone, BusIconThin as BusIconThinDuotone } from "../static/duotone/b.js";
import { BusIconSolid as BusIconSolidEtch } from "../static/etch/b.js";
import { BusIconThin as BusIconThinGraphite } from "../static/graphite/b.js";
import { BusIconDuoRegular as BusIconDuoRegularJelly, BusIconFillRegular as BusIconFillRegularJelly, BusIconRegular as BusIconRegularJelly } from "../static/jelly/b.js";
import { BusIconSolid as BusIconSolidMosaic } from "../static/mosaic/b.js";
import { BusIconDuoSolid as BusIconDuoSolidNotdog, BusIconSolid as BusIconSolidNotdog } from "../static/notdog/b.js";
import { BusIconRegular as BusIconRegularPixel } from "../static/pixel/b.js";
import { BusIconLight as BusIconLightSharp, BusIconRegular as BusIconRegularSharp, BusIconSolid as BusIconSolidSharp, BusIconThin as BusIconThinSharp } from "../static/sharp/b.js";
import { BusIconLight as BusIconLightSharpDuotone, BusIconRegular as BusIconRegularSharpDuotone, BusIconSolid as BusIconSolidSharpDuotone, BusIconThin as BusIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BusIconDuoRegular as BusIconDuoRegularSlab, BusIconPressDuoRegular as BusIconPressDuoRegularSlab, BusIconPressRegular as BusIconPressRegularSlab, BusIconRegular as BusIconRegularSlab } from "../static/slab/b.js";
import { BusIconLight as BusIconLightThumbprint } from "../static/thumbprint/b.js";
import { BusIconDuoSemibold as BusIconDuoSemiboldUtility, BusIconFillSemibold as BusIconFillSemiboldUtility, BusIconSemibold as BusIconSemiboldUtility } from "../static/utility/b.js";
import { BusIconSolid as BusIconSolidVellum } from "../static/vellum/b.js";
import { BusIconSemibold as BusIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BusIconRegularChisel,
  },
  "classic": {
    "light": BusIconLightClassic,
    "regular": BusIconRegularClassic,
    "solid": BusIconSolidClassic,
    "thin": BusIconThinClassic,
  },
  "duotone": {
    "default": BusIconDefaultDuotone,
    "light": BusIconLightDuotone,
    "regular": BusIconRegularDuotone,
    "thin": BusIconThinDuotone,
  },
  "etch": {
    "solid": BusIconSolidEtch,
  },
  "graphite": {
    "thin": BusIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BusIconDuoRegularJelly,
    "fill-regular": BusIconFillRegularJelly,
    "regular": BusIconRegularJelly,
  },
  "mosaic": {
    "solid": BusIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BusIconDuoSolidNotdog,
    "solid": BusIconSolidNotdog,
  },
  "pixel": {
    "regular": BusIconRegularPixel,
  },
  "sharp": {
    "light": BusIconLightSharp,
    "regular": BusIconRegularSharp,
    "solid": BusIconSolidSharp,
    "thin": BusIconThinSharp,
  },
  "sharp-duotone": {
    "light": BusIconLightSharpDuotone,
    "regular": BusIconRegularSharpDuotone,
    "solid": BusIconSolidSharpDuotone,
    "thin": BusIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BusIconDuoRegularSlab,
    "press-duo-regular": BusIconPressDuoRegularSlab,
    "press-regular": BusIconPressRegularSlab,
    "regular": BusIconRegularSlab,
  },
  "thumbprint": {
    "light": BusIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BusIconDuoSemiboldUtility,
    "fill-semibold": BusIconFillSemiboldUtility,
    "semibold": BusIconSemiboldUtility,
  },
  "vellum": {
    "solid": BusIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BusIconSemiboldWhiteboard,
  },
};

export const BusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
