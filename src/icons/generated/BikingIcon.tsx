import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BikingIconRegular as BikingIconRegularChisel } from "../static/chisel/b.js";
import { BikingIconLight as BikingIconLightClassic, BikingIconRegular as BikingIconRegularClassic, BikingIconSolid as BikingIconSolidClassic, BikingIconThin as BikingIconThinClassic } from "../static/classic/b.js";
import { BikingIconDefault as BikingIconDefaultDuotone, BikingIconLight as BikingIconLightDuotone, BikingIconRegular as BikingIconRegularDuotone, BikingIconThin as BikingIconThinDuotone } from "../static/duotone/b.js";
import { BikingIconSolid as BikingIconSolidEtch } from "../static/etch/b.js";
import { BikingIconThin as BikingIconThinGraphite } from "../static/graphite/b.js";
import { BikingIconDuoRegular as BikingIconDuoRegularJelly, BikingIconFillRegular as BikingIconFillRegularJelly, BikingIconRegular as BikingIconRegularJelly } from "../static/jelly/b.js";
import { BikingIconSolid as BikingIconSolidMosaic } from "../static/mosaic/b.js";
import { BikingIconDuoSolid as BikingIconDuoSolidNotdog, BikingIconSolid as BikingIconSolidNotdog } from "../static/notdog/b.js";
import { BikingIconRegular as BikingIconRegularPixel } from "../static/pixel/b.js";
import { BikingIconLight as BikingIconLightSharp, BikingIconRegular as BikingIconRegularSharp, BikingIconSolid as BikingIconSolidSharp, BikingIconThin as BikingIconThinSharp } from "../static/sharp/b.js";
import { BikingIconLight as BikingIconLightSharpDuotone, BikingIconRegular as BikingIconRegularSharpDuotone, BikingIconSolid as BikingIconSolidSharpDuotone, BikingIconThin as BikingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BikingIconDuoRegular as BikingIconDuoRegularSlab, BikingIconPressDuoRegular as BikingIconPressDuoRegularSlab, BikingIconPressRegular as BikingIconPressRegularSlab, BikingIconRegular as BikingIconRegularSlab } from "../static/slab/b.js";
import { BikingIconLight as BikingIconLightThumbprint } from "../static/thumbprint/b.js";
import { BikingIconDuoSemibold as BikingIconDuoSemiboldUtility, BikingIconFillSemibold as BikingIconFillSemiboldUtility, BikingIconSemibold as BikingIconSemiboldUtility } from "../static/utility/b.js";
import { BikingIconSolid as BikingIconSolidVellum } from "../static/vellum/b.js";
import { BikingIconSemibold as BikingIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BikingIconRegularChisel,
  },
  "classic": {
    "light": BikingIconLightClassic,
    "regular": BikingIconRegularClassic,
    "solid": BikingIconSolidClassic,
    "thin": BikingIconThinClassic,
  },
  "duotone": {
    "default": BikingIconDefaultDuotone,
    "light": BikingIconLightDuotone,
    "regular": BikingIconRegularDuotone,
    "thin": BikingIconThinDuotone,
  },
  "etch": {
    "solid": BikingIconSolidEtch,
  },
  "graphite": {
    "thin": BikingIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BikingIconDuoRegularJelly,
    "fill-regular": BikingIconFillRegularJelly,
    "regular": BikingIconRegularJelly,
  },
  "mosaic": {
    "solid": BikingIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BikingIconDuoSolidNotdog,
    "solid": BikingIconSolidNotdog,
  },
  "pixel": {
    "regular": BikingIconRegularPixel,
  },
  "sharp": {
    "light": BikingIconLightSharp,
    "regular": BikingIconRegularSharp,
    "solid": BikingIconSolidSharp,
    "thin": BikingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BikingIconLightSharpDuotone,
    "regular": BikingIconRegularSharpDuotone,
    "solid": BikingIconSolidSharpDuotone,
    "thin": BikingIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BikingIconDuoRegularSlab,
    "press-duo-regular": BikingIconPressDuoRegularSlab,
    "press-regular": BikingIconPressRegularSlab,
    "regular": BikingIconRegularSlab,
  },
  "thumbprint": {
    "light": BikingIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BikingIconDuoSemiboldUtility,
    "fill-semibold": BikingIconFillSemiboldUtility,
    "semibold": BikingIconSemiboldUtility,
  },
  "vellum": {
    "solid": BikingIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BikingIconSemiboldWhiteboard,
  },
};

export const BikingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
