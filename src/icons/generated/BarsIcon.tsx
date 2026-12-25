import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BarsIconRegular as BarsIconRegularChisel } from "../static/chisel/b.js";
import { BarsIconLight as BarsIconLightClassic, BarsIconRegular as BarsIconRegularClassic, BarsIconSolid as BarsIconSolidClassic, BarsIconThin as BarsIconThinClassic } from "../static/classic/b.js";
import { BarsIconDefault as BarsIconDefaultDuotone, BarsIconLight as BarsIconLightDuotone, BarsIconRegular as BarsIconRegularDuotone, BarsIconThin as BarsIconThinDuotone } from "../static/duotone/b.js";
import { BarsIconSolid as BarsIconSolidEtch } from "../static/etch/b.js";
import { BarsIconThin as BarsIconThinGraphite } from "../static/graphite/b.js";
import { BarsIconDuoRegular as BarsIconDuoRegularJelly, BarsIconFillRegular as BarsIconFillRegularJelly, BarsIconRegular as BarsIconRegularJelly } from "../static/jelly/b.js";
import { BarsIconSolid as BarsIconSolidMosaic } from "../static/mosaic/b.js";
import { BarsIconDuoSolid as BarsIconDuoSolidNotdog, BarsIconSolid as BarsIconSolidNotdog } from "../static/notdog/b.js";
import { BarsIconRegular as BarsIconRegularPixel } from "../static/pixel/b.js";
import { BarsIconLight as BarsIconLightSharp, BarsIconRegular as BarsIconRegularSharp, BarsIconSolid as BarsIconSolidSharp, BarsIconThin as BarsIconThinSharp } from "../static/sharp/b.js";
import { BarsIconLight as BarsIconLightSharpDuotone, BarsIconRegular as BarsIconRegularSharpDuotone, BarsIconSolid as BarsIconSolidSharpDuotone, BarsIconThin as BarsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BarsIconDuoRegular as BarsIconDuoRegularSlab, BarsIconPressDuoRegular as BarsIconPressDuoRegularSlab, BarsIconPressRegular as BarsIconPressRegularSlab, BarsIconRegular as BarsIconRegularSlab } from "../static/slab/b.js";
import { BarsIconLight as BarsIconLightThumbprint } from "../static/thumbprint/b.js";
import { BarsIconDuoSemibold as BarsIconDuoSemiboldUtility, BarsIconFillSemibold as BarsIconFillSemiboldUtility, BarsIconSemibold as BarsIconSemiboldUtility } from "../static/utility/b.js";
import { BarsIconSolid as BarsIconSolidVellum } from "../static/vellum/b.js";
import { BarsIconSemibold as BarsIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BarsIconRegularChisel,
  },
  "classic": {
    "light": BarsIconLightClassic,
    "regular": BarsIconRegularClassic,
    "solid": BarsIconSolidClassic,
    "thin": BarsIconThinClassic,
  },
  "duotone": {
    "default": BarsIconDefaultDuotone,
    "light": BarsIconLightDuotone,
    "regular": BarsIconRegularDuotone,
    "thin": BarsIconThinDuotone,
  },
  "etch": {
    "solid": BarsIconSolidEtch,
  },
  "graphite": {
    "thin": BarsIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BarsIconDuoRegularJelly,
    "fill-regular": BarsIconFillRegularJelly,
    "regular": BarsIconRegularJelly,
  },
  "mosaic": {
    "solid": BarsIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BarsIconDuoSolidNotdog,
    "solid": BarsIconSolidNotdog,
  },
  "pixel": {
    "regular": BarsIconRegularPixel,
  },
  "sharp": {
    "light": BarsIconLightSharp,
    "regular": BarsIconRegularSharp,
    "solid": BarsIconSolidSharp,
    "thin": BarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BarsIconLightSharpDuotone,
    "regular": BarsIconRegularSharpDuotone,
    "solid": BarsIconSolidSharpDuotone,
    "thin": BarsIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BarsIconDuoRegularSlab,
    "press-duo-regular": BarsIconPressDuoRegularSlab,
    "press-regular": BarsIconPressRegularSlab,
    "regular": BarsIconRegularSlab,
  },
  "thumbprint": {
    "light": BarsIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BarsIconDuoSemiboldUtility,
    "fill-semibold": BarsIconFillSemiboldUtility,
    "semibold": BarsIconSemiboldUtility,
  },
  "vellum": {
    "solid": BarsIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BarsIconSemiboldWhiteboard,
  },
};

export const BarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
