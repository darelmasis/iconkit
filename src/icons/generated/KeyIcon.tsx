import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KeyIconRegular as KeyIconRegularChisel } from "../static/chisel/k.js";
import { KeyIconLight as KeyIconLightClassic, KeyIconRegular as KeyIconRegularClassic, KeyIconSolid as KeyIconSolidClassic, KeyIconThin as KeyIconThinClassic } from "../static/classic/k.js";
import { KeyIconDefault as KeyIconDefaultDuotone, KeyIconLight as KeyIconLightDuotone, KeyIconRegular as KeyIconRegularDuotone, KeyIconThin as KeyIconThinDuotone } from "../static/duotone/k.js";
import { KeyIconSolid as KeyIconSolidEtch } from "../static/etch/k.js";
import { KeyIconThin as KeyIconThinGraphite } from "../static/graphite/k.js";
import { KeyIconDuoRegular as KeyIconDuoRegularJelly, KeyIconFillRegular as KeyIconFillRegularJelly, KeyIconRegular as KeyIconRegularJelly } from "../static/jelly/k.js";
import { KeyIconSolid as KeyIconSolidMosaic } from "../static/mosaic/k.js";
import { KeyIconDuoSolid as KeyIconDuoSolidNotdog, KeyIconSolid as KeyIconSolidNotdog } from "../static/notdog/k.js";
import { KeyIconRegular as KeyIconRegularPixel } from "../static/pixel/k.js";
import { KeyIconLight as KeyIconLightSharp, KeyIconRegular as KeyIconRegularSharp, KeyIconSolid as KeyIconSolidSharp, KeyIconThin as KeyIconThinSharp } from "../static/sharp/k.js";
import { KeyIconLight as KeyIconLightSharpDuotone, KeyIconRegular as KeyIconRegularSharpDuotone, KeyIconSolid as KeyIconSolidSharpDuotone, KeyIconThin as KeyIconThinSharpDuotone } from "../static/sharp-duotone/k.js";
import { KeyIconDuoRegular as KeyIconDuoRegularSlab, KeyIconPressDuoRegular as KeyIconPressDuoRegularSlab, KeyIconPressRegular as KeyIconPressRegularSlab, KeyIconRegular as KeyIconRegularSlab } from "../static/slab/k.js";
import { KeyIconLight as KeyIconLightThumbprint } from "../static/thumbprint/k.js";
import { KeyIconDuoSemibold as KeyIconDuoSemiboldUtility, KeyIconFillSemibold as KeyIconFillSemiboldUtility, KeyIconSemibold as KeyIconSemiboldUtility } from "../static/utility/k.js";
import { KeyIconSolid as KeyIconSolidVellum } from "../static/vellum/k.js";
import { KeyIconSemibold as KeyIconSemiboldWhiteboard } from "../static/whiteboard/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": KeyIconRegularChisel,
  },
  "classic": {
    "light": KeyIconLightClassic,
    "regular": KeyIconRegularClassic,
    "solid": KeyIconSolidClassic,
    "thin": KeyIconThinClassic,
  },
  "duotone": {
    "default": KeyIconDefaultDuotone,
    "light": KeyIconLightDuotone,
    "regular": KeyIconRegularDuotone,
    "thin": KeyIconThinDuotone,
  },
  "etch": {
    "solid": KeyIconSolidEtch,
  },
  "graphite": {
    "thin": KeyIconThinGraphite,
  },
  "jelly": {
    "duo-regular": KeyIconDuoRegularJelly,
    "fill-regular": KeyIconFillRegularJelly,
    "regular": KeyIconRegularJelly,
  },
  "mosaic": {
    "solid": KeyIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": KeyIconDuoSolidNotdog,
    "solid": KeyIconSolidNotdog,
  },
  "pixel": {
    "regular": KeyIconRegularPixel,
  },
  "sharp": {
    "light": KeyIconLightSharp,
    "regular": KeyIconRegularSharp,
    "solid": KeyIconSolidSharp,
    "thin": KeyIconThinSharp,
  },
  "sharp-duotone": {
    "light": KeyIconLightSharpDuotone,
    "regular": KeyIconRegularSharpDuotone,
    "solid": KeyIconSolidSharpDuotone,
    "thin": KeyIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": KeyIconDuoRegularSlab,
    "press-duo-regular": KeyIconPressDuoRegularSlab,
    "press-regular": KeyIconPressRegularSlab,
    "regular": KeyIconRegularSlab,
  },
  "thumbprint": {
    "light": KeyIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": KeyIconDuoSemiboldUtility,
    "fill-semibold": KeyIconFillSemiboldUtility,
    "semibold": KeyIconSemiboldUtility,
  },
  "vellum": {
    "solid": KeyIconSolidVellum,
  },
  "whiteboard": {
    "semibold": KeyIconSemiboldWhiteboard,
  },
};

export const KeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
