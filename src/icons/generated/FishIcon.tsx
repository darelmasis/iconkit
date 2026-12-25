import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FishIconRegular as FishIconRegularChisel } from "../static/chisel/f.js";
import { FishIconLight as FishIconLightClassic, FishIconRegular as FishIconRegularClassic, FishIconSolid as FishIconSolidClassic, FishIconThin as FishIconThinClassic } from "../static/classic/f.js";
import { FishIconDefault as FishIconDefaultDuotone, FishIconLight as FishIconLightDuotone, FishIconRegular as FishIconRegularDuotone, FishIconThin as FishIconThinDuotone } from "../static/duotone/f.js";
import { FishIconSolid as FishIconSolidEtch } from "../static/etch/f.js";
import { FishIconThin as FishIconThinGraphite } from "../static/graphite/f.js";
import { FishIconDuoRegular as FishIconDuoRegularJelly, FishIconFillRegular as FishIconFillRegularJelly, FishIconRegular as FishIconRegularJelly } from "../static/jelly/f.js";
import { FishIconSolid as FishIconSolidMosaic } from "../static/mosaic/f.js";
import { FishIconDuoSolid as FishIconDuoSolidNotdog, FishIconSolid as FishIconSolidNotdog } from "../static/notdog/f.js";
import { FishIconRegular as FishIconRegularPixel } from "../static/pixel/f.js";
import { FishIconLight as FishIconLightSharp, FishIconRegular as FishIconRegularSharp, FishIconSolid as FishIconSolidSharp, FishIconThin as FishIconThinSharp } from "../static/sharp/f.js";
import { FishIconLight as FishIconLightSharpDuotone, FishIconRegular as FishIconRegularSharpDuotone, FishIconSolid as FishIconSolidSharpDuotone, FishIconThin as FishIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FishIconDuoRegular as FishIconDuoRegularSlab, FishIconPressDuoRegular as FishIconPressDuoRegularSlab, FishIconPressRegular as FishIconPressRegularSlab, FishIconRegular as FishIconRegularSlab } from "../static/slab/f.js";
import { FishIconLight as FishIconLightThumbprint } from "../static/thumbprint/f.js";
import { FishIconDuoSemibold as FishIconDuoSemiboldUtility, FishIconFillSemibold as FishIconFillSemiboldUtility, FishIconSemibold as FishIconSemiboldUtility } from "../static/utility/f.js";
import { FishIconSolid as FishIconSolidVellum } from "../static/vellum/f.js";
import { FishIconSemibold as FishIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "chisel": {
    "regular": FishIconRegularChisel,
  },
  "classic": {
    "light": FishIconLightClassic,
    "regular": FishIconRegularClassic,
    "solid": FishIconSolidClassic,
    "thin": FishIconThinClassic,
  },
  "duotone": {
    "default": FishIconDefaultDuotone,
    "light": FishIconLightDuotone,
    "regular": FishIconRegularDuotone,
    "thin": FishIconThinDuotone,
  },
  "etch": {
    "solid": FishIconSolidEtch,
  },
  "graphite": {
    "thin": FishIconThinGraphite,
  },
  "jelly": {
    "duo-regular": FishIconDuoRegularJelly,
    "fill-regular": FishIconFillRegularJelly,
    "regular": FishIconRegularJelly,
  },
  "mosaic": {
    "solid": FishIconSolidMosaic,
  },
  "notdog": {
    "duo-solid": FishIconDuoSolidNotdog,
    "solid": FishIconSolidNotdog,
  },
  "pixel": {
    "regular": FishIconRegularPixel,
  },
  "sharp": {
    "light": FishIconLightSharp,
    "regular": FishIconRegularSharp,
    "solid": FishIconSolidSharp,
    "thin": FishIconThinSharp,
  },
  "sharp-duotone": {
    "light": FishIconLightSharpDuotone,
    "regular": FishIconRegularSharpDuotone,
    "solid": FishIconSolidSharpDuotone,
    "thin": FishIconThinSharpDuotone,
  },
  "slab": {
    "duo-regular": FishIconDuoRegularSlab,
    "press-duo-regular": FishIconPressDuoRegularSlab,
    "press-regular": FishIconPressRegularSlab,
    "regular": FishIconRegularSlab,
  },
  "thumbprint": {
    "light": FishIconLightThumbprint,
  },
  "utility": {
    "duo-semibold": FishIconDuoSemiboldUtility,
    "fill-semibold": FishIconFillSemiboldUtility,
    "semibold": FishIconSemiboldUtility,
  },
  "vellum": {
    "solid": FishIconSolidVellum,
  },
  "whiteboard": {
    "semibold": FishIconSemiboldWhiteboard,
  },
};

export const FishIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
