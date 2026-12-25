import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BombIconRegular as BombIconRegularChisel } from "../static/chisel/b.js";
import { BombIconLight as BombIconLightClassic, BombIconRegular as BombIconRegularClassic, BombIconSolid as BombIconSolidClassic, BombIconThin as BombIconThinClassic } from "../static/classic/b.js";
import { BombIconDefault as BombIconDefaultDuotone, BombIconLight as BombIconLightDuotone, BombIconRegular as BombIconRegularDuotone, BombIconThin as BombIconThinDuotone } from "../static/duotone/b.js";
import { BombIconSolid as BombIconSolidEtch } from "../static/etch/b.js";
import { BombIconThin as BombIconThinGraphite } from "../static/graphite/b.js";
import { BombIconDuoRegular as BombIconDuoRegularJelly, BombIconFillRegular as BombIconFillRegularJelly, BombIconRegular as BombIconRegularJelly } from "../static/jelly/b.js";
import { BombIconSolid as BombIconSolidMosaic } from "../static/mosaic/b.js";
import { BombIconDuoSolid as BombIconDuoSolidNotdog, BombIconSolid as BombIconSolidNotdog } from "../static/notdog/b.js";
import { BombIconRegular as BombIconRegularPixel } from "../static/pixel/b.js";
import { BombIconLight as BombIconLightSharp, BombIconRegular as BombIconRegularSharp, BombIconSolid as BombIconSolidSharp, BombIconThin as BombIconThinSharp } from "../static/sharp/b.js";
import { BombIconLight as BombIconLightSharpDuotone, BombIconRegular as BombIconRegularSharpDuotone, BombIconSolid as BombIconSolidSharpDuotone, BombIconThin as BombIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BombIconDuoRegular as BombIconDuoRegularSlab, BombIconPressDuoRegular as BombIconPressDuoRegularSlab, BombIconPressRegular as BombIconPressRegularSlab, BombIconRegular as BombIconRegularSlab } from "../static/slab/b.js";
import { BombIconLight as BombIconLightThumbprint } from "../static/thumbprint/b.js";
import { BombIconDuoSemibold as BombIconDuoSemiboldUtility, BombIconFillSemibold as BombIconFillSemiboldUtility, BombIconSemibold as BombIconSemiboldUtility } from "../static/utility/b.js";
import { BombIconSolid as BombIconSolidVellum } from "../static/vellum/b.js";
import { BombIconSemibold as BombIconSemiboldWhiteboard } from "../static/whiteboard/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": BombIconRegularChisel,
  },
  "classic": {
    "light": BombIconLightClassic,
    "regular": BombIconRegularClassic,
    "solid": BombIconSolidClassic,
    "thin": BombIconThinClassic,
  },
  "duotone": {
    "default": BombIconDefaultDuotone,
    "light": BombIconLightDuotone,
    "regular": BombIconRegularDuotone,
    "thin": BombIconThinDuotone,
  },
  "etch": {
    "solid": BombIconSolidEtch,
  },
  "graphite": {
    "thin": BombIconThinGraphite,
  },
  "jelly": {
    "duo-regular": BombIconDuoRegularJelly,
    "fill-regular": BombIconFillRegularJelly,
    "regular": BombIconRegularJelly,
  },
  "mosaic": {
    "solid": BombIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": BombIconDuoSolidNotdog,
    "solid": BombIconSolidNotdog,
  },
  "pixel": {
    "regular": BombIconRegularPixel,
  },
  "sharp": {
    "light": BombIconLightSharp,
    "regular": BombIconRegularSharp,
    "solid": BombIconSolidSharp,
    "thin": BombIconThinSharp,
  },
  "sharp-duotone": {
    "light": BombIconLightSharpDuotone,
    "regular": BombIconRegularSharpDuotone,
    "solid": BombIconSolidSharpDuotone,
    "thin": BombIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": BombIconDuoRegularSlab,
    "press-duo-regular": BombIconPressDuoRegularSlab,
    "press-regular": BombIconPressRegularSlab,
    "regular": BombIconRegularSlab,
  },
  "thumbprint": {
    "light": BombIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": BombIconDuoSemiboldUtility,
    "fill-semibold": BombIconFillSemiboldUtility,
    "semibold": BombIconSemiboldUtility,
  },
  "vellum": {
    "solid": BombIconSolidVellum,
  },
  "whiteboard": {
    "semibold": BombIconSemiboldWhiteboard,
  },
};

export const BombIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
